package com.meridiancrest.user.aop;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

/**
 * Cross-cutting aspect that times every {@code @RestController} method invocation
 * and every {@code @Service} call.  Logged at DEBUG so it doesn't drown
 * production logs; flip the package log level to see it.
 *
 * <p>Implemented at the platform level using Spring AOP + AspectJ syntax —
 * proxied via CGLIB at runtime, so no compile-time weaving is needed.
 */
@Slf4j
@Aspect
@Component
public class TimingAspect {

    @Pointcut("within(@org.springframework.web.bind.annotation.RestController *)")
    public void anyController() {}

    @Pointcut("within(@org.springframework.stereotype.Service *)")
    public void anyService() {}

    @Around("anyController() || anyService()")
    public Object time(ProceedingJoinPoint pjp) throws Throwable {
        long t0 = System.nanoTime();
        try {
            return pjp.proceed();
        } finally {
            long us = (System.nanoTime() - t0) / 1_000;
            log.debug("⏱  {}.{}  ({} µs)",
                    pjp.getSignature().getDeclaringType().getSimpleName(),
                    pjp.getSignature().getName(),
                    us);
        }
    }
}
