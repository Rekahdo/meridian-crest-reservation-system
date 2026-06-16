package com.meridiancrest.room.aop;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.stereotype.Component;

/** Times every controller + service call.  See user-service for full docs. */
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
            log.debug("⏱  {}.{}  ({} µs)",
                    pjp.getSignature().getDeclaringType().getSimpleName(),
                    pjp.getSignature().getName(),
                    (System.nanoTime() - t0) / 1_000);
        }
    }
}
