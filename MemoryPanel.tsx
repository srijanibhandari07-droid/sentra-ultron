"use client";

import { useEffect, useState } from "react";

type Note = { id: string; text: string; at: string };
type Task = { id: string; text: string; due: string; done: boolean };

function load<T>(key: string): T[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]") as T[]; }
  catch { return []; }
}

export default function MemoryPanel() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [note, setNote] = useState("");
  const [task, setTask] = useState("");
  const [due, setDue] = useState("");
  const [command, setCommand] = useState("");
  const [reply, setReply] = useState("SENTRA online. Your notes and tasks are stored in this browser.");
  const [listening, setListening] = useState(false);

  useEffect(() => {
    setNotes(load<Note>("sentra-notes"));
    setTasks(load<Task>("sentra-tasks"));
  }, []);
  useEffect(() => { localStorage.setItem("sentra-notes", JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem("sentra-tasks", JSON.stringify(tasks)); }, [tasks]);

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  };
  const addNote = () => {
    if (!note.trim()) return;
    setNotes([{ id: crypto.randomUUID(), text: note.trim(), at: new Date().toLocaleString() }, ...notes]);
    setNote(""); setReply("Saved to your local memory vault.");
  };
  const addTask = () => {
    if (!task.trim()) return;
    setTasks([{ id: crypto.randomUUID(), text: task.trim(), due, done: false }, ...tasks]);
    setTask(""); setDue(""); setReply("Task added.");
  };
  const runCommand = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    let answer = "";
    if (lower.startsWith("remember that ")) {
      const text = q.slice(14);
      setNotes([{ id: crypto.randomUUID(), text, at: new Date().toLocaleString() }, ...notes]);
      answer = "I saved that in this browser's local memory.";
    } else if (lower.includes("remember") || lower.includes("saved note")) {
      answer = notes.length ? `You have ${notes.length} saved notes. Latest: ${notes[0].text}` : "Your memory vault is empty.";
    } else if (lower.includes("task") || lower.includes("remind")) {
      const open = tasks.filter(t => !t.done);
      answer = open.length ? `You have ${open.length} open tasks. ${open.slice(0, 3).map(t => t.text).join(". ")}` : "You have no open tasks.";
    } else {
      answer = "I can save notes, list your saved notes and read your tasks. Connect a secure AI backend for open-ended conversation.";
    }
    setReply(answer); speak(answer);
  };
  const listen = () => {
    const Speech = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Speech) { setReply("Speech recognition is not supported in this browser. Try Chrome or use the text command."); return; }
    const recognition = new Speech();
    recognition.lang = "en-IN"; recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setReply("Microphone error. Check browser permission.");
    recognition.onresult = (event: any) => runCommand(event.results[0][0].transcript);
    recognition.start();
  };

  return <aside className="sentra-panel">
    <div className="sentra-heading"><div><span className="sentra-pulse"/> SENTRA CORE</div><small>PERSONAL MEMORY</small></div>
    <div className="sentra-reply">{reply}</div>
    <div className="sentra-command">
      <input value={command} onChange={e => setCommand(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { runCommand(command); setCommand(""); } }} placeholder="Ask what I remember…"/>
      <button onClick={() => { runCommand(command); setCommand(""); }}>SEND</button>
      <button onClick={listen}>{listening ? "LISTENING" : "MIC"}</button>
    </div>
    <section className="sentra-section">
      <div className="sentra-section-title">MEMORY VAULT <span>{notes.length}</span></div>
      <div className="sentra-add"><input value={note} onChange={e => setNote(e.target.value)} onKeyDown={e => e.key === "Enter" && addNote()} placeholder="Save a thought or detail…"/><button onClick={addNote}>+</button></div>
      <div className="sentra-list">{notes.slice(0, 8).map(n => <div className="sentra-item" key={n.id}><div>{n.text}<small>{n.at}</small></div><button aria-label="Delete note" onClick={() => setNotes(notes.filter(x => x.id !== n.id))}>×</button></div>)}{!notes.length && <p className="sentra-empty">Nothing saved yet.</p>}</div>
    </section>
    <section className="sentra-section">
      <div className="sentra-section-title">TASKS <span>{tasks.filter(t => !t.done).length} OPEN</span></div>
      <div className="sentra-add task-add"><input value={task} onChange={e => setTask(e.target.value)} onKeyDown={e => e.key === "Enter" && addTask()} placeholder="Add a task…"/><button onClick={addTask}>+</button></div>
      <input className="sentra-date" type="datetime-local" value={due} onChange={e => setDue(e.target.value)}/>
      <div className="sentra-list">{tasks.slice(0, 8).map(t => <div className={`sentra-item ${t.done ? "is-done" : ""}`} key={t.id}><button className="sentra-check" onClick={() => setTasks(tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}>{t.done ? "✓" : "○"}</button><div>{t.text}{t.due && <small>{new Date(t.due).toLocaleString()}</small>}</div><button aria-label="Delete task" onClick={() => setTasks(tasks.filter(x => x.id !== t.id))}>×</button></div>)}{!tasks.length && <p className="sentra-empty">No tasks added.</p>}</div>
    </section>
    <div className="sentra-privacy">LOCAL MEMORY · SAVED IN THIS BROWSER · NO CLOUD SYNC</div>
  </aside>;
}
