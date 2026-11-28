import { useState } from "react";
import { Check, Copy } from "lucide-react";

export const CodeBlock = ({ code, lang = "bash" }) => {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setOk(true);
      setTimeout(() => setOk(false), 1500);
    } catch { /* clipboard tidak tersedia */ }
  };
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-border">
      <div className="flex items-center justify-between bg-card px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>{["bash", "sh"].includes(lang) ? "Terminal window" : lang}</span>
        <button onClick={copy} aria-label="Copy code" className="hover:text-primary">{ok ? <Check size={16} /> : <Copy size={16} />}</button>
      </div>
      <pre className="overflow-x-auto bg-[#0d1117] p-4 text-sm leading-6 text-slate-200">
        <code>
          {code.split("\n").map((line, i) => (
            <div key={i}><span className="mr-4 inline-block w-6 select-none text-right text-slate-500">{i + 1}</span>{line}</div>
          ))}
        </code>
      </pre>
    </div>
  );
};
