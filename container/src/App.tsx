import { useState, Suspense, lazy } from 'react';

const TodoList = lazy(() => import('todo_list/TodoList'));
const TodoForm = lazy(() => import('todo_form/TodoForm'));

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = (newTodo: Todo) => {
    setTodos([...todos, newTodo]);
  };

  const handleDeleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Todo App</h1>
      <Suspense fallback="Loading form...">
        <TodoForm onAdd={handleAddTodo} />
      </Suspense>
      <Suspense fallback="Loading list...">
        <TodoList todos={todos} onDelete={handleDeleteTodo} />
      </Suspense>
    </div>
  );
}

export default App;
