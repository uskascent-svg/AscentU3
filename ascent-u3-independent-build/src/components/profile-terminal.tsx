import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, Terminal, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { runTerminalCommand, terminalCommands } from "@/lib/portfolio-data";

const welcome = ["Detect. Prevent. Protect.", "ASCENT U3 profile terminal ready.", 'Type "help" to explore the profile.'];

export function ProfileTerminal() {
  const [entries, setEntries] = useState<{ command: string; lines: string[] }[]>([{ command: "", lines: welcome }]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const historyIndex = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => { const output = outputRef.current; if (output) output.scrollTop = output.scrollHeight; }, [entries]);

  function execute(command: string) {
    const result = runTerminalCommand(command);
    if (!command.trim()) return;
    setHistory(previous => { const next = [...previous, command].slice(-50); historyIndex.current = next.length; return next; });
    if (result.action === "clear") setEntries([]);
    else setEntries(previous => [...previous, { command, lines: result.lines }].slice(-30));
    setInput("");
    inputRef.current?.focus({ preventScroll: true });
  }

  function submit(event: FormEvent) { event.preventDefault(); execute(input); }

  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      historyIndex.current = Math.max(0, Math.min(history.length, historyIndex.current + (event.key === "ArrowUp" ? -1 : 1)));
      setInput(history[historyIndex.current] ?? "");
    }
    if (event.key === "Tab" && input.trim()) {
      const matches = terminalCommands.filter(command => command.startsWith(input.trim().toLowerCase()));
      if (matches.length === 1) { event.preventDefault(); setInput(matches[0] ?? ""); }
    }
  }

  return <section className="profile-terminal" aria-labelledby="terminal-title">
    <div className="terminal-header"><h2 id="terminal-title"><Terminal size={16} /> PROFILE TERMINAL</h2><Button variant="iconLink" size="icon" aria-label="Reset terminal" title="Reset terminal" onClick={() => { setEntries([{ command: "", lines: welcome }]); setHistory([]); historyIndex.current = 0; }}><RotateCcw size={15} /></Button></div>
    <div className="terminal-output" ref={outputRef} role="log" aria-live="polite" aria-relevant="additions" tabIndex={0} aria-label="Terminal output">{entries.map((entry, index) => <div className="terminal-entry" key={index}>{entry.command && <div className="terminal-echo"><span aria-hidden="true">&gt; </span>{entry.command}</div>}{entry.lines.map((line, i) => <p key={i}>{line}</p>)}</div>)}</div>
    <form onSubmit={submit} className="terminal-input-row"><span aria-hidden="true" className="text-primary">&gt;</span><label htmlFor="terminal-command" className="sr-only">Terminal command</label><input id="terminal-command" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} onKeyDown={keyDown} placeholder="help" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={200} /><Button type="submit" variant="iconLink" size="icon" aria-label="Run command" title="Run command"><ArrowRight /></Button></form>
    <div className="terminal-shortcuts" aria-label="Quick commands">{["help", "whoami", "projects", "skills", "github", "linkedin", "contact"].map(command => <Button key={command} variant="ghost" size="sm" onClick={() => execute(command)}>{command}</Button>)}</div>
  </section>;
}
