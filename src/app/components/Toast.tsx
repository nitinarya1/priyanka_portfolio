"use client";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

type Msg = { title: string; body?: string };

/** Show a short announcement at the bottom of the screen (Sorting Hat, Snitch catches…). */
export function toast(msg: Msg) {
  window.dispatchEvent(new CustomEvent<Msg>("pg-toast", { detail: msg }));
}

export default function Toast() {
  const [msg, setMsg] = useState<(Msg & { id: number }) | null>(null);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      const detail = (e as CustomEvent<Msg>).detail;
      setMsg({ ...detail, id: Date.now() });
      clearTimeout(t);
      t = setTimeout(() => setMsg(null), 3200);
    };
    window.addEventListener("pg-toast", on);
    return () => {
      window.removeEventListener("pg-toast", on);
      clearTimeout(t);
    };
  }, []);

  return (
    <div aria-live="polite" role="status">
      {msg && (
        <div key={msg.id} className="toast">
          <p className="display text-[1.35rem] primary flex items-center justify-center gap-2">
            <Sparkles size={18} className="metal" aria-hidden /> {msg.title}
          </p>
          {msg.body && <p className="quill muted text-[1.05rem] mt-0.5">{msg.body}</p>}
        </div>
      )}
    </div>
  );
}
