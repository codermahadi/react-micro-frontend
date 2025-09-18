# Technical Architecture Document
## React.js Microfrontend Todo Application

**Version:** 1.0  
**Date:** January 2025  
**Document Type:** Technical Architecture  
**Related PRD:** microfrontend-prd.md  

---

## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[Container App :5000]
    B --> C[Todo Form MFE :5002]
    B --> D[Todo List MFE :5001]
    B --> E[UI Components MFE :5003]
    C --> E
    
    subgraph "Host Application"
        B
    end
    
    subgraph "Remote Microfrontends"
        C
        D
        E
    end
    
    subgraph "Module Federation Runtime"
        F[Shared Dependencies]
        G[Remote Entry Points]
        H[Dynamic Imports]
    end
    
    B --> F
    C --> F
    D --> F
    E --> F
```

## 2. Technology Description

- **Frontend Framework:** React@19.1.0 + Vite@6.3.5
- **Module Federation:** @originjs/vite-plugin-federation@1.4.1
- **Build Tool:** Vite with ES modules support
- **Design System:** Style Dictionary@4.0.0 + Tailwind CSS@3.4.0
- **Styling:** CSS Modules + Tailwind CSS + Design Tokens
- **Development:** ESLint@9.25.0 + React development tools + Storybook@8.0.0
- **Backend:** None (Client-side only application)

## 3. Route Definitions

| Route | Purpose | Microfrontend |
|-------|---------|---------------|
| / | Main application shell with todo form and list | Container |
| N/A | Todo creation form component | Todo Form (embedded) |
| N/A | Todo list display component | Todo List (embedded) |
| N/A | Shared UI component library | UI Components (consumed) |

*Note: This application uses component-level microfrontends rather than route-based microfrontends.*

## 4. Design System Architecture

### 4.1 Design Token Structure

**Token Categories and Organization:**
```json
{
  "color": {
    "primary": {
      "50": { "value": "#eff6ff" },
      "500": { "value": "#3b82f6" },
      "900": { "value": "#1e3a8a" }
    },
    "semantic": {
      "success": { "value": "{color.green.500}" },
      "error": { "value": "{color.red.500}" }
    }
  },
  "typography": {
    "fontFamily": {
      "sans": { "value": ["Inter", "system-ui", "sans-serif"] }
    },
    "fontSize": {
      "sm": { "value": "14px" },
      "base": { "value": "16px" },
      "lg": { "value": "18px" }
    }
  },
  "spacing": {
    "xs": { "value": "4px" },
    "sm": { "value": "8px" },
    "md": { "value": "16px" },
    "lg": { "value": "24px" }
  }
}
```

### 4.2 Style Dictionary Configuration

**Build Configuration:**
```javascript
// style-dictionary.config.js
module.exports = {
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'dist/css/',
      files: [{
        destination: 'variables.css',
        format: 'css/variables'
      }]
    },
    js: {
      transformGroup: 'js',
      buildPath: 'dist/js/',
      files: [{
        destination: 'tokens.js',
        format: 'javascript/es6'
      }]
    },
    tailwind: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [{
        destination: 'tailwind-tokens.js',
        format: 'javascript/object'
      }]
    }
  }
};
```

### 4.3 Tailwind CSS Integration

**Tailwind Configuration:**
```javascript
// tailwind.config.js
const tokens = require('./dist/tailwind-tokens.js');

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: tokens.color,
      fontFamily: tokens.typography.fontFamily,
      fontSize: tokens.typography.fontSize,
      spacing: tokens.spacing,
      boxShadow: tokens.shadow,
      borderRadius: tokens.borderRadius
    }
  },
  plugins: []
};
```

## 5. API Definitions

### 5.1 Microfrontend Component Interfaces

**TodoForm Component Interface**
```typescript
interface TodoFormProps {
  onAdd: (todo: string) => void;
}

interface TodoFormComponent {
  props: TodoFormProps;
  exposes: './TodoForm';
  remotes: {
    ui_components: 'Button' | 'Input' | 'Card'
  };
}
```

**TodoList Component Interface**
```typescript
interface TodoListProps {
  todos: string[];
  onDelete: (index: number) => void;
}

interface TodoListComponent {
  props: TodoListProps;
  exposes: './TodoList';
}
```

**UI Components Interface**
```typescript
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  type?: 'button' | 'submit';
}

interface InputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  label?: string;
}

interface CardProps {
  children: React.ReactNode;
  title?: string;
  elevation?: 'low' | 'medium' | 'high';
}
```

### 5.2 Design System Component Interfaces

**Design Token Consumer Interface:**
```typescript
interface DesignTokens {
  color: {
    primary: Record<string, string>;
    semantic: {
      success: string;
      error: string;
      warning: string;
    };
  };
  typography: {
    fontFamily: Record<string, string[]>;
    fontSize: Record<string, string>;
    fontWeight: Record<string, number>;
  };
  spacing: Record<string, string>;
  shadow: Record<string, string>;
  borderRadius: Record<string, string>;
}

interface ThemeProvider {
  tokens: DesignTokens;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}
```

**Enhanced UI Component Interfaces:**
```typescript
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  state?: 'default' | 'hover' | 'active' | 'disabled';
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

interface InputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  state?: 'default' | 'error' | 'success';
  className?: string;
}

interface CardProps {
  children: React.ReactNode;
  title?: string;
  elevation?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}
```

### 5.3 Module Federation Configuration

**Container Configuration**
```javascript
federation({
  name: 'container',
  remotes: {
    todo_list: "http://localhost:5001/assets/remoteEntry.js",
    todo_form: "http://localhost:5002/assets/remoteEntry.js",
    ui_components: "http://localhost:5003/assets/remoteEntry.js"
  },
  shared: ['react', 'react-dom']
})
```

**Remote Microfrontend Configurations**
```javascript
// Todo Form
federation({
  name: 'todo_form',
  filename: 'remoteEntry.js',
  exposes: {
    './TodoForm': './src/components/TodoForm'
  },
  remotes: {
    ui_components: "http://localhost:5003/assets/remoteEntry.js"
  },
  shared: ['react', 'react-dom']
})

// Todo List
federation({
  name: 'todo_list',
  filename: 'remoteEntry.js',
  exposes: {
    './TodoList': './src/components/TodoList'
  },
  shared: ['react', 'react-dom']
})

// UI Components
federation({
  name: 'ui_components',
  filename: 'remoteEntry.js',
  exposes: {
    './Button': './src/components/Button',
    './Card': './src/components/Card',
    './Input': './src/components/Input'
  },
  shared: ['react', 'react-dom']
})
```

## 6. Server Architecture Diagram

```mermaid
graph TD
    A[Development Environment] --> B[Container Server :5000]
    A --> C[Todo Form Server :5002]
    A --> D[Todo List Server :5001]
    A --> E[UI Components Server :5003]
    
    subgraph "Vite Development Servers"
        B
        C
        D
        E
    end
    
    subgraph "CORS Configuration"
        F[Cross-Origin Resource Sharing]
        G[Allowed Origins]
        H[Credential Support]
    end
    
    B --> F
    C --> F
    D --> F
    E --> F
    
    subgraph "Build Output"
        I[Static Assets]
        J[Remote Entry Files]
        K[Shared Dependencies]
    end
    
    B --> I
    C --> J
    D --> J
    E --> J
```

## 7. Design System Build Process

### 7.1 Token Build Pipeline

```mermaid
graph TD
    A[Design Token Sources] --> B[Style Dictionary]
    B --> C[CSS Variables]
    B --> D[JavaScript Tokens]
    B --> E[Tailwind Config]
    
    C --> F[UI Components]
    D --> F
    E --> G[Tailwind CSS]
    G --> F
    
    F --> H[Microfrontend Bundles]
    
    subgraph "Token Sources"
        A
    end
    
    subgraph "Build Process"
        B
        C
        D
        E
    end
    
    subgraph "Output Formats"
        F
        G
        H
    end
```

### 7.2 Development Workflow

**Token Update Process:**
1. Design tokens updated in JSON source files
2. Style Dictionary build process generates platform outputs
3. Tailwind CSS configuration automatically updated
4. UI components consume updated tokens
5. Visual regression tests validate changes
6. Documentation automatically regenerated

**Build Commands:**
```bash
# Build design tokens
npm run tokens:build

# Watch for token changes
npm run tokens:watch

# Validate token structure
npm run tokens:validate

# Generate documentation
npm run tokens:docs
```

## 8. Data Model

### 8.1 Data Model Definition

```mermaid
erDiagram
    APPLICATION {
        string[] todos
        number selectedIndex
        boolean isLoading
    }
    
    TODO_ITEM {
        string text
        number index
        date createdAt
    }
    
    UI_STATE {
        string inputValue
        boolean hasError
        string errorMessage
    }
    
    APPLICATION ||--o{ TODO_ITEM : contains
    APPLICATION ||--|| UI_STATE : manages
```

### 8.2 Data Definition Language

**Application State Structure**
```typescript
// Main application state (managed in Container)
interface ApplicationState {
  todos: string[];
  isLoading: boolean;
  error: string | null;
}

// Todo form state (local to TodoForm component)
interface TodoFormState {
  inputValue: string;
  isSubmitting: boolean;
  validationError: string | null;
}

// Todo list state (derived from application state)
interface TodoListState {
  displayTodos: string[];
  selectedIndex: number | null;
}

// UI component states
interface ButtonState {
  isPressed: boolean;
  isDisabled: boolean;
}

interface InputState {
  value: string;
  isFocused: boolean;
  hasError: boolean;
}

interface CardState {
  isExpanded: boolean;
  elevation: 'low' | 'medium' | 'high';
}
```

**Initial State Configuration**
```javascript
// Container initial state
const initialApplicationState = {
  todos: [],
  isLoading: false,
  error: null
};

// TodoForm initial state
const initialFormState = {
  inputValue: '',
  isSubmitting: false,
  validationError: null
};

// Example todo data structure
const exampleTodos = [
  'Learn React microfrontends',
  'Implement module federation',
  'Create shared component library',
  'Set up development environment'
];
```

**State Management Patterns**
```javascript
// Container state management
const [todos, setTodos] = useState([]);

const handleAddTodo = (newTodo) => {
  setTodos(prevTodos => [...prevTodos, newTodo]);
};

const handleDeleteTodo = (index) => {
  setTodos(prevTodos => prevTodos.filter((_, i) => i !== index));
};

// Form state management
const [todo, setTodo] = useState('');

const handleSubmit = (e) => {
  e.preventDefault();
  if (todo.trim()) {
    onAdd(todo);
    setTodo('');
  }
};
```

---

## Development Environment Setup

### Port Configuration
- **Container Application:** http://localhost:5000
- **Todo List Microfrontend:** http://localhost:5001
- **Todo Form Microfrontend:** http://localhost:5002
- **UI Components Library:** http://localhost:5003

### CORS Configuration
All microfrontends are configured with CORS support to allow cross-origin requests between the different development servers.

### Build Configuration
- **Module Preload:** Disabled for better federation support
- **Target:** ESNext for modern browser support
- **Minification:** Disabled in development
- **CSS Code Splitting:** Disabled to prevent federation issues

---

*This technical architecture document provides the implementation details for the React.js Microfrontend Todo Application and should be referenced during development and deployment phases.*