import { useEffect, useState } from "react";
import { Icon } from "./icons";

export default function EmailNotification({ 
  email, 
  onClose 
}: { 
  email: string; 
  onClose: () => void 
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 500);
    }, 6000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, [onClose]);

  return (
    <div className={`fixed bottom-8 right-8 z-50 transition-all duration-500 transform ${
      visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
    }`}>
      <div className="bg-stone-900 text-white rounded-2xl p-5 shadow-2xl border border-stone-700 flex gap-4 max-w-sm">
        <div className="h-10 w-10 bg-stone-800 rounded-full flex items-center justify-center flex-shrink-0">
          <Icon.Check className="h-5 w-5 text-amber-400" />
        </div>
        <div>
          <div className="font-serif text-sm">Confirmation Sent</div>
          <p className="text-stone-400 text-xs mt-1 leading-relaxed">
            A digital receipt and check-in instructions have been sent to <strong>{email}</strong>.
          </p>
        </div>
        <button onClick={() => setVisible(false)} className="text-stone-500 hover:text-white self-start">
          <Icon.Close className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
