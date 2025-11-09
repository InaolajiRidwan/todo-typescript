import { useState, useEffect } from "react";

function App() {
  const [inputValue, setInputValue] = useState<string>("");
  const [todo, setTodo] = useState<string[]>([]);

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      setTodo(JSON.parse(storedTodos));
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todo));
  }, [todo]);

  const handleAddBtn = () => {
    const newTodo = inputValue.trim();
    if (!newTodo) return;
    setTodo((prev) => {
      return [...prev, newTodo];
    });

    setInputValue("");
  };

  const handleRemove = (index: number) => {
    setTodo((prev) => {
      return prev.filter((_, i) => i !== index);
    });
  };

  return (
    <section className="bg-gray-200 min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          My Todo List
        </h1>

        <div className="flex flex-col md:flex-row gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <button
            onClick={handleAddBtn}
            className="bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-2 rounded-md transition duration-200"
          >
            Add
          </button>
        </div>
      </div>
      <div className="mt-10">
        {todo.length === 0 ? (
          <>
            <p>No todolist yet. Add one above</p>
          </>
        ) : (
          <>
            <ul className="space-y-2 ">
              {todo.map((item, index) => {
                return (
                  <li
                    key={index}
                    className="flex gap-10 justify-between items-center bg-gray-50 p-3 rounded-md border border-gray-200"
                  >
                    <span className="text-gray-800">{item}</span>
                    <button
                      onClick={() => handleRemove(index)}
                      className="cursor-pointer"
                    >
                      🗑️
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

export default App;
