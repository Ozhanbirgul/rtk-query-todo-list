import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen transition-colors duration-300 
      bg-gradient-to-br from-indigo-100 via-white to-purple-100
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
      flex items-center justify-center p-6"
    >
      <div className="w-full max-w-lg backdrop-blur-xl 
        bg-white/70 dark:bg-gray-800/70 
        shadow-2xl rounded-3xl p-8 
        border border-white/40 dark:border-gray-700"
      >

        <div className="flex justify-end mb-4">
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-lg 
              bg-gray-200 dark:bg-gray-700 
              dark:text-white transition"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <h1 className="text-3xl font-bold text-center mb-8 
          bg-gradient-to-r from-indigo-600 to-purple-600 
          bg-clip-text text-transparent"
        >
          Todo Manager
        </h1>

        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}

export default App;