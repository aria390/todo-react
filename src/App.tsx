import { useState } from "react";
import { useTodo } from "./Store/useTodo";
import { v4 as uuidv4 } from "uuid";

function App() {
  const { todo, setTodo } = useTodo();
  const [title, setTitle] = useState("");

  return (
    <main className="flex flex-col gap-4 bg-white rounded-[8px] shadow-md p-[3rem] py-20 w-full transition-all">
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-4xl font-semibold">Grocery Bud</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setTodo({
              id: uuidv4(),
              title: title,
            });
            
          }}
          className="flex justify-between w-full"
        >
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className="bg-[#f1f5f8] text[#f1f5f8] rounded-l-[8px] w-full p-2"
            type="text"
            id="inputText"
            placeholder="e.g. bread"
          />
          <button
            type="submit"
            className="bg-[#a5d5f8] rounded-r-[8px] p-1 cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
      <ul className="flex flex-col gap-3">
        {todo.map(() => (
          <li>{title}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
