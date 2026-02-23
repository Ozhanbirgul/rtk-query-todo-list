import { useState } from "react";
import {
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} from "../services/todoApi";

function TodoItem({ todo }) {
  const [deleteTodo] = useDeleteTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();

  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const handleUpdate = async () => {
    if (!newTitle.trim()) return;

    await updateTodo({
      id: todo.id,
      title: newTitle,
    });

    setIsEditing(false);
  };

  return (
    <li className="bg-white p-4 mb-4 rounded-xl shadow flex justify-between items-center">
      {isEditing ? (
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="border px-2 py-1 rounded flex-1 mr-2"
        />
      ) : (
        <span>{todo.title}</span>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <button onClick={handleUpdate} className="text-green-600">
            Kaydet
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-blue-600">
            Düzenle
          </button>
        )}

        <button onClick={() => deleteTodo(todo.id)} className="text-red-600">
          Sil
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
