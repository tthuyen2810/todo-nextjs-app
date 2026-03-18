"use client";

import { useState, useEffect } from "react";
import {
  PlusCircle,
  ListTodo,
  Trash2,
  CheckCircle2,
  Circle,
  ClipboardList,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [tasks, setTasks] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("todo-tasks");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      toast.error("Nhập công việc đi bạn ơi!");
      return;
    }

    setTasks([
      { id: uuidv4(), text: inputValue, completed: false },
      ...tasks,
    ]);
    setInputValue("");
    toast.success("Thêm thành công!");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    toast.success("Đã xóa!");
  };

  const filteredTasks = tasks.filter((t) =>
    filter === "active"
      ? !t.completed
      : filter === "completed"
      ? t.completed
      : true
  );

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=2000')] bg-cover bg-center flex items-center justify-center p-4 sm:p-8 font-sans relative">
      <div className="absolute inset-0 bg-slate-900/55 backdrop-blur-[2px]"></div>

      <Toaster position="top-center" />

      <div className="relative z-10 w-full max-w-xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col max-h-[90vh] border border-white/70">
        <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-2xl text-blue-700">
              <ListTodo size={28} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
                Công việc
              </h1>
              
            </div>
          </div>

          <div className="text-sm font-semibold text-blue-700 bg-blue-50 px-4 py-2 rounded-full shadow-inner border border-blue-100">
            {tasks.filter((t) => t.completed).length} / {tasks.length} Hoàn thành
          </div>
        </div>

        <form onSubmit={addTask} className="flex gap-2 sm:gap-3 mb-6 relative group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Thêm công việc mới..."
            className="flex-1 px-5 py-4 rounded-2xl border-2 border-slate-200 bg-white focus:bg-white focus:outline-none focus:border-blue-500 transition-all text-slate-700 placeholder:text-slate-400 text-base shadow-sm"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 rounded-2xl transition-all shadow-lg hover:shadow-blue-500/30 flex items-center justify-center hover:scale-105 active:scale-95"
          >
            <PlusCircle size={26} />
          </button>
        </form>

        <div className="flex gap-2 mb-6 bg-slate-100 p-1.5 rounded-2xl">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all ${
                filter === f
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-200"
              }`}
            >
              {f === "all" ? "Tất cả" : f === "active" ? "Đang làm" : "Đã xong"}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto flex-1 pr-2">
          {filteredTasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-slate-400"
            >
              <ClipboardList
                size={64}
                className="mb-4 text-slate-300"
                strokeWidth={1.5}
              />
              <p className="text-lg font-semibold text-slate-600">
                Không có công việc nào!
              </p>
              <p className="text-sm text-slate-400 mt-1">
                Hãy thêm một công việc mới để bắt đầu
              </p>
            </motion.div>
          ) : (
            <ul className="space-y-3 pb-2">
              <AnimatePresence>
                {filteredTasks.map((task) => (
                  <motion.li
                    key={task.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`group flex items-center justify-between p-4 sm:p-5 rounded-2xl shadow-sm border transition-all duration-300 ${
                      task.completed
                        ? "bg-slate-50 border-slate-200"
                        : "bg-white border-blue-100 hover:border-blue-200"
                    }`}
                  >
                    <div
                      className="flex items-center gap-4 cursor-pointer flex-1"
                      onClick={() => toggleComplete(task.id)}
                    >
                      <motion.div whileTap={{ scale: 0.8 }}>
                        {task.completed ? (
                          <CheckCircle2 className="text-green-500" size={26} />
                        ) : (
                          <Circle
                            className="text-slate-300 group-hover:text-blue-400 transition-colors"
                            size={26}
                          />
                        )}
                      </motion.div>

                      <span
                        className={`flex-1 text-[15px] sm:text-base transition-all duration-300 ${
                          task.completed
                            ? "line-through text-slate-400"
                            : "text-slate-700 font-medium"
                        }`}
                      >
                        {task.text}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="opacity-100 sm:opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 hover:bg-red-50 p-2.5 rounded-xl transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}