import { useState } from "react";
import { useGetTodosQuery } from "../services/todoApi";
import FilterButtons from "./FilterButtons";
import TodoItem from "./TodoItem";

function TodoList() {
  const { data: todos, isLoading, isError } = useGetTodosQuery();
  const [filter, setFilter] = useState("all");

  if (isLoading) return <p>Yükleniyor...</p>;
  if (isError) return <p>Hata oluştu</p>;

  const filteredTodos = [...todos].reverse().filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true; // all
  });

  return (
    <div>
      {/* Filtre Butonları */}
      <FilterButtons filter={filter} setFilter={setFilter} />

      {/* Liste */}
      <ul>
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
