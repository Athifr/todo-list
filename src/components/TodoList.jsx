import { useState } from "react";
import { useTodos } from "../hooks/useTodos";

function TodoCard({ todo, onStar, onDelete, onRename, onMove }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempText, setTempText] = useState(todo.task);

  return (
    <div
      className={`p-4 rounded-xl shadow-sm border transition-all mb-3 group ${
        todo.is_starred
          ? "bg-yellow-50 border-yellow-200 shadow-yellow-100"
          : "bg-white border-gray-100"
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <button
          onClick={() => onStar(todo.id, todo.is_starred)}
          className={todo.is_starred ? "text-yellow-400" : "text-gray-300"}
        >
          {todo.is_starred ? "★" : "☆"}
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100"
        >
          🗑️
        </button>
      </div>
      {isEditing ? (
        <input
          className="w-full border-b-2 border-blue-500 outline-none bg-transparent py-1 font-medium text-gray-700"
          value={tempText}
          autoFocus
          onChange={(e) => setTempText(e.target.value)}
          onBlur={() => {
            onRename(todo.id, tempText);
            setIsEditing(false);
          }}
          onKeyDown={(e) =>
            e.key === "Enter" &&
            (onRename(todo.id, tempText), setIsEditing(false))
          }
        />
      ) : (
        <p
          onClick={() => setIsEditing(true)}
          className={`text-gray-700 cursor-pointer hover:text-blue-600 font-medium break-words transition-all ${
            todo.status === "done" ? "line-through text-gray-400 italic" : ""
          }`}
        >
          {todo.task}
        </p>
      )}
      <div className="flex justify-between mt-4 pt-3 border-t border-gray-50">
        <button
          onClick={() => onMove(todo.id, todo.status, "prev")}
          className="text-gray-400 hover:text-blue-500"
        >
          ←
        </button>
        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
          {todo.status}
        </span>
        <button
          onClick={() => onMove(todo.id, todo.status, "next")}
          className="text-gray-400 hover:text-blue-500"
        >
          →
        </button>
      </div>
    </div>
  );
}

export default function TodoList({ session }) {
  const { todos, addTodo, toggleStarred, deleteTodo, renameTask, moveStatus } =
    useTodos(session.user.id);
  const [text, setText] = useState("");

  const columns = [
    { id: "todo", title: "To Do List", color: "bg-gray-100" },
    { id: "on progress", title: "On Progress", color: "bg-blue-50" },
    { id: "done", title: "Done", color: "bg-green-50" },
  ];

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTodo(text);
          setText("");
        }}
        className="max-w-md mx-auto flex gap-2 mb-10"
      >
        <input
          className="flex-1 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tambah tugas baru..."
        />
        <button className="bg-blue-600 text-white px-6 rounded-xl font-bold">
          TAMBAH
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => (
          <div
            key={col.id}
            className={`${col.color} p-4 rounded-2xl min-h-[500px]`}
          >
            <h3 className="font-bold text-gray-600 mb-4 px-2 flex justify-between uppercase text-sm tracking-widest">
              {col.title}
              <span className="bg-white px-2 rounded-full shadow-sm">
                {todos.filter((t) => t.status?.toLowerCase() === col.id).length}
              </span>
            </h3>
            {todos
              .filter((t) => (t.status?.toLowerCase() || "todo") === col.id)
              .map((todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onStar={toggleStarred}
                  onDelete={deleteTodo}
                  onRename={renameTask}
                  onMove={moveStatus}
                />
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
