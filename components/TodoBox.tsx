import React from "react";
import Box from "@mui/material/Box";

const TodoList = ({
  todos,
  onRemoveItem,
}: {
  todos: string[];
  onRemoveItem: (index: number) => void;
}) => {
  return (
    <div className="mt-4">
      {todos.map((todo: string, index: number) => (
        <div key={todo} className="todo-item">
          <div className="label">
            <label className="item-label">{index + 1}. </label>
            {todo}
          </div>
          <button className="delete-button" onClick={() => onRemoveItem(index)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

const TodoBox = () => {
  const initialTodos = localStorage.getItem("todos");
  const [todos, setTodos] = React.useState<string[]>(
    initialTodos ? JSON.parse(initialTodos) : [],
  );
  const [value, setValue] = React.useState<string>("");

  React.useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleChange = React.useCallback(
    (event: Event) => {
      setValue(event.target?.value);
    },
    [setValue],
  );

  const handleSubmit = React.useCallback(() => {
    setTodos((prev: string[]) => [...prev, value]);
    setValue("");
  }, [value]);

  const handleRemoveItem = React.useCallback(
    (index: number) => {
      const updatedTodos = [...todos];
      updatedTodos.splice(index, 1);

      setTodos(updatedTodos);
    },
    [todos],
  );

  const handleKeyDown = React.useCallback(
    (event) => {
      if (event.key === "Enter" && value.trim() !== "") {
        handleSubmit();
      }
    },
    [value, handleSubmit],
  );

  return (
    <Box
      className="border-1 border-solid shadow p-4"
      style={{ width: "600px", height: "auto" }}
    >
      <label className="todo-header ">Todo List</label>

      <div className="w-full flex h-10">
        <input
          className="input w-full display-inline h-10"
          onChange={handleChange}
          value={value}
          onKeyDown={handleKeyDown}
          placeholder="Enter Todo here"
        />
        <button
          className="submit-button"
          onClick={handleSubmit}
          onKeyDown={handleKeyDown}
        >
          Submit
        </button>
      </div>

      {todos ? (
        <TodoList todos={todos} onRemoveItem={handleRemoveItem} />
      ) : null}
    </Box>
  );
};

export { TodoBox };
