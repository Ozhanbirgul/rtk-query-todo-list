import { useState } from "react";
import { useAddTodoMutation } from "../services/todoApi";

function AddTodo() {
  const [title, setTitle] = useState("");
  const [addTodo, { isLoading }] = useAddTodoMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    await addTodo({
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      priority: "low",
    });

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex ap-3 mb-6">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New Todo..."
        className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <button
        type="submit"
        disabled={isLoading}
        className="px-4 py-2 m-1 rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 transition disabled:opacity-50"
      >
        {isLoading ? "Ekleniyor..." : "Add"}
      </button>
    </form>
  );
}
export default AddTodo;
