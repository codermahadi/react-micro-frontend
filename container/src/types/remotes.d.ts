declare module 'todo_list/TodoList' {
  import { ComponentType } from 'react';
  
  export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: Date;
  }
  
  export interface TodoListProps {
    todos: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
  }
  
  const TodoList: ComponentType<TodoListProps>;
  export default TodoList;
}

declare module 'todo_form/TodoForm' {
  import { ComponentType } from 'react';
  
  export interface TodoFormProps {
    onAdd: (text: string) => void;
  }
  
  const TodoForm: ComponentType<TodoFormProps>;
  export default TodoForm;
}

declare module 'ui_components/Button' {
  import { ComponentType, ButtonHTMLAttributes } from 'react';
  
  export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'small' | 'medium' | 'large';
    children: React.ReactNode;
  }
  
  const Button: ComponentType<ButtonProps>;
  export default Button;
}

declare module 'ui_components/Input' {
  import { ComponentType, InputHTMLAttributes } from 'react';
  
  export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    variant?: 'default' | 'error';
  }
  
  const Input: ComponentType<InputProps>;
  export default Input;
}

declare module 'ui_components/Card' {
  import { ComponentType, HTMLAttributes } from 'react';
  
  export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    children: React.ReactNode;
    variant?: 'default' | 'elevated';
  }
  
  const Card: ComponentType<CardProps>;
  export default Card;
}

declare module 'ui_components/tokens' {
  export const tokens: {
    borderRadius: Record<string, string>;
    color: Record<string, string>;
    shadow: Record<string, string>;
    spacing: Record<string, string>;
    typography: Record<string, string>;
  };
}