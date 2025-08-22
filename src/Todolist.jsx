import React, { useState } from 'react';

function Todolist() {
  const [tasks, setTasks] = useState(['Eat breakfast', 'Take a shower']);
  const [newTask, setNewTask] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function startEdit(index) {
    setEditIndex(index);
    setEditValue(tasks[index]);
  }

  function saveUpdate() {
    if (editValue.trim() === '') return;
    const updated = [...tasks];
    updated[editIndex] = editValue;
    setTasks(updated);
    setEditIndex(null);
    setEditValue('');
  }

  function addTask() {
    if (newTask.trim() !== '') {
      setTasks((t) => [...t, newTask]);
      setNewTask('');
    }
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  function moveTaskUp(index) {
    if (index > 0) {
      const updated = [...tasks];
      [updated[index], updated[index - 1]] = [updated[index - 1], updated[index]];
      setTasks(updated);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updated = [...tasks];
      [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
      setTasks(updated);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-100 antialiased p-6">
      <main className="relative mx-auto max-w-4xl px-4 py-10">
        <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_40px_rgba(2,6,23,0.6)]">
          <header className="flex flex-col gap-4 border-b border-white/10 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Mening Vazifalarim</h1>
              <p className="mt-1 text-sm text-slate-300">Bugun bajariladigan ishlar roʻyxati</p>
            </div>
            <div className="flex w-full gap-3 md:w-auto">
              <input
                value={newTask}
                onChange={handleInputChange}
                placeholder="Yangi vazifa..."
                className="flex-1 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 outline-none ring-2 ring-transparent transition focus:border-white/20 focus:ring-indigo-500/30"
              />
              <button
                onClick={addTask}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-tr from-indigo-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold shadow-lg shadow-indigo-900/40 transition hover:brightness-110 active:scale-[.98]"
              >
                Qo‘shish
              </button>
            </div>
          </header>

          <ul className="flex flex-col gap-3 p-6">
            {tasks.map((task, index) => (
              <li
                key={index}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-white/20 hover:bg-white/10 transition"
              >
                {editIndex === index ? (
                  <input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="rounded-xl px-3 py-1 text-black"
                  />
                ) : (
                  <span>{task}</span>
                )}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => moveTaskUp(index)}
                    className="icon-btn inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 hover:border-white/20 hover:bg-white/10 active:scale-95"
                  >
                    ⬆
                  </button>
                  <button
                    onClick={() => moveTaskDown(index)}
                    className="icon-btn inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 hover:border-white/20 hover:bg-white/10 active:scale-95"
                  >
                    ⬇
                  </button>
                  {editIndex === index ? (
                    <button
                      onClick={saveUpdate}
                      className="icon-btn px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-xl"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEdit(index)}
                      className="icon-btn px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-xl"
                    >
                      ✏️
                    </button>
                  )}
                  <button
                    onClick={() => deleteTask(index)}
                    className="icon-btn danger inline-flex items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 p-2 text-rose-300 hover:border-rose-500/40 hover:bg-rose-500/20 active:scale-95"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default Todolist;
