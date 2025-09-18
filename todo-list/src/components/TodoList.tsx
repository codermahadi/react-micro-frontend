import Button from 'ui_components/Button';
import Card from 'ui_components/Card';

interface Todo {
  id: string;
  text: string;
  completed?: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onDelete: (index: number) => void;
}

const TodoList = ({ todos, onDelete }: TodoListProps) => {
  return (
    <Card title="Todo List">
      <div className="space-y-3">
        {todos.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No todos yet. Add one above!</p>
        ) : (
          todos.map((todo, index) => (
            <div key={todo.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span 
                className={`flex-1 ${
                  todo.completed ? 'line-through text-gray-500' : 'text-gray-900'
                }`}
              >
                {todo.text}
              </span>
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => onDelete(index)}
              >
                Delete
              </Button>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};

export default TodoList;