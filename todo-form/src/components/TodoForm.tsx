import { useState } from 'react';
import './TodoForm.css';
import Button from 'ui_components/Button';
import Input from 'ui_components/Input';
import Card from 'ui_components/Card';

interface Todo {
  id: string;
  text: string;
  completed?: boolean;
}

interface TodoFormProps {
  onAdd: (todo: Todo) => void;
}

const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [todo, setTodo] = useState<string>('');

  const handleClick = () => {
    console.log('Button clicked');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (todo.trim()) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: todo.trim(),
        completed: false
      };
      onAdd(newTodo);
      setTodo('');
    }
  };

  return (
    <Card title="Add New Todo">
      <form className="todo-form" onSubmit={handleSubmit}>
        <Input
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="What needs to be done?"
          label="New Todo"
        />
        <Button type="submit" variant="primary" onClick={handleClick}>
          Add Todo
        </Button>
      </form>
    </Card>
  );
};

export default TodoForm;