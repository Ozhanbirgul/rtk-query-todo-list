function FilterButtons({ filter, setFilter }) {
  return (
    <div className="flex justify-center gap-3 mb-4">
      <button
        onClick={() => setFilter("all")}
        className={`px-3 py-1 rounded ${
          filter === "all" ? "bg-indigo-500 text-white" : "bg-gray-200"
        }`}
      >
        All
      </button>
      <button
        onClick={() => setFilter("completed")}
        className={`px-3 py-1 rounded ${
          filter === "completed" ? "bg-indigo-500 text-white" : "bg-gray-200"
        }`}
      >
        Completed
      </button>
      <button
        onClick={() => setFilter("pending")}
        className={`px-3 py-1 rounded ${
          filter === "pending" ? "bg-indigo-500 text-white" : "bg-gray-200"
        }`}
      >
        Pending
      </button>
    </div>
  );
}

export default FilterButtons;
