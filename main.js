const { createElement: h, useState, useEffect } = React;

function App() {
  // Vazifalar brauzer xotirasidan o'qiladi
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("tasks") || "[]"));
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");

  // Har o'zgarishda saqlanadi
  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);

  function add(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: text.trim(), done: false }]);
    setText("");
  }
  const toggle = id => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = id => setTasks(tasks.filter(t => t.id !== id));

  const doneCount = tasks.filter(t => t.done).length;
  const shown = tasks.filter(t => filter === "All" || (filter === "Done") === t.done);

  return h("main", null,
    h("h1", null, "My tasks"),
    h("form", { onSubmit: add },
      h("input", { value: text, onChange: e => setText(e.target.value), placeholder: "New task", "aria-label": "New task" }),
      h("button", null, "Add")),
    h("progress", { value: doneCount, max: tasks.length || 1, "aria-label": "Progress" }),
    h("nav", null, ["All", "Active", "Done"].map(name =>
      h("button", { key: name, className: filter === name ? "on" : "", onClick: () => setFilter(name) }, name))),
    !shown.length && h("p", null, "Nothing here yet."),
    h("ul", null, shown.map(t =>
      h("li", { key: t.id, className: t.done ? "done" : "" },
        h("label", null, h("input", { type: "checkbox", checked: t.done, onChange: () => toggle(t.id) }), " ", t.title),
        h("button", { onClick: () => remove(t.id) }, "Delete")))),
    h("p", null, tasks.length - doneCount + " left"),
    doneCount > 0 && h("button", { onClick: () => setTasks(tasks.filter(t => !t.done)) }, "Clear completed"));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
