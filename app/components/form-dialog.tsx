'use client';

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Plus, X } from "lucide-react";

export function AddButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={onClick}
      className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-caption font-semibold text-white hover:bg-blue-700">
      <Plus size={16} aria-hidden="true" />
      {children}
    </button>
  );
}

type Props = {
  title: string;
  onClose: () => void;
  children: ReactNode;
  error?: string;
  busy?: boolean;
};

export function FormDialog({ title, onClose, children, error, busy }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] max-w-xl overflow-hidden rounded-xl bg-white text-slate-900 backdrop:bg-slate-900/50">
      <div className="flex max-h-[92dvh] flex-col">
        <header className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-2 sm:px-6">
          <h2 id={titleId} className="min-w-0 text-headline font-semibold [overflow-wrap:anywhere]">{title}</h2>
          <button type="button" onClick={onClose} disabled={busy} title="Schließen" aria-label="Schließen"
            className="grid size-10 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <X size={18} />
          </button>
        </header>
        <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 [&_input]:min-w-0 [&_select]:min-w-0 [&_button[type=submit]]:min-h-10">
          {children}
        </div>
        {error && <p role="alert" className="border-t border-rose-100 bg-rose-50 px-4 py-2 text-body text-rose-800">{error}</p>}
      </div>
    </dialog>
  );
}
