import React from 'react';
import { useMaison } from '../../lib/stateStore';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast } = useMaison();

  if (!toast) return null;

  return (
    <aside
      id="maison-toast-notification"
      aria-label="Notification message"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 sm:max-w-sm sm:w-full bg-[#16151A] text-[#F6F1EA] shadow-2xl border border-[#B89A62]/30 p-4 animate-slideUp flex items-start gap-3 mb-[env(safe-area-inset-bottom)]"
    >
      <div className="shrink-0 mt-0.5">
        {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#B89A62]" />}
        {toast.type === 'info' && <Info className="w-5 h-5 text-[#A77A83]" />}
        {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400" />}
      </div>

      <div className="flex-1 min-w-0">
        <h5 className="font-serif text-sm font-semibold tracking-wide text-[#F6F1EA]">
          {toast.title}
        </h5>
        <p className="text-xs text-[#8D857D] mt-0.5 leading-snug break-words">
          {toast.message}
        </p>
      </div>
    </aside>
  );
};
