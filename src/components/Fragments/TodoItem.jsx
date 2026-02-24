import React from "react";

const TodoItem = (props) => {
  const { children, id, isComplete, handleDelete, handleToggle } = props;
  return (
    <div
      className={`flex items-center gap-2 cursor-pointer inset-shadow-sm ${isComplete ? "inset-shadow-slate-950" : "inset-shadow-cyan-900"} bg-slate-800  pl-5 min-h-12 rounded-2xl mb-2`}
    >
      <div
        onClick={() => handleToggle(id)}
        className="flex items-center flex-1 gap-3"
      >
        <i
          className={`${isComplete ? "fa-solid fa-circle-check" : "fa-regular fa-circle"} text-xl text-cyan-300`}
        ></i>
        <p
          className={` py-2 text-md ${isComplete ? "line-through opacity-60" : ""} select-none`}
        >
          {children}
        </p>
      </div>
      <div
        className={`h-7 m-4 aspect-square flex items-center justify-center ${isComplete ? "bg-cyan-500 shadow-lg shadow-cyan-500/50 " : "bg-slate-700"} rounded-full w-7`}
      >
        <i
          onClick={() => {
            handleDelete(id);
          }}
          className="fa-solid fa-trash text-md "
        ></i>
      </div>
    </div>
  );
};

export default TodoItem;
