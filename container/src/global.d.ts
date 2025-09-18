// Global type declarations for Module Federation

// Todo type definition
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

// Module Federation remote declarations
declare module 'todo_list/TodoList' {
  import { ComponentType } from 'react';
  const TodoList: ComponentType<{
    todos: Todo[];
    onDelete: (index: number) => void;
  }>;
  export default TodoList;
}

declare module 'todo_form/TodoForm' {
  import { ComponentType } from 'react';
  const TodoForm: ComponentType<{
    onAdd: (todo: Todo) => void;
  }>;
  export default TodoForm;
}

declare module 'ui_components/Button' {
  import { ComponentType, ButtonHTMLAttributes } from 'react';
  interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
  }
  const Button: ComponentType<ButtonProps>;
  export default Button;
}

declare module 'ui_components/Input' {
  import { ComponentType, InputHTMLAttributes } from 'react';
  interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    variant?: 'default' | 'error' | 'success';
    size?: 'sm' | 'md' | 'lg';
    label?: string;
    helperText?: string;
    error?: string;
  }
  const Input: ComponentType<InputProps>;
  export default Input;
}

declare module 'ui_components/Card' {
  import { ComponentType, HTMLAttributes, ReactNode } from 'react';
  interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'elevated' | 'outlined';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    header?: ReactNode;
    footer?: ReactNode;
  }
  const Card: ComponentType<CardProps>;
  export default Card;
}

declare module 'ui_components/tokens' {
  export * from 'ui_components/dist/tokens';
}