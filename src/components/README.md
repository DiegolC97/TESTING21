# Components

This directory contains reusable React components for the TESTEST application.

## Structure

- **UI Components**: Basic UI elements (buttons, inputs, etc.)
- **Feature Components**: Complex components with business logic
- **Layout Components**: Components for page layout and structure

## Naming Convention

- Use PascalCase for component names
- Include the component type in the filename (e.g., `Button.tsx`, `Modal.tsx`)
- Create an `index.ts` file for easy imports when you have multiple related components

## Example Component Structure

```typescript
// components/Button/Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
}) => {
  return (
    <button 
      className={`btn btn--${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// components/Button/index.ts
export { Button } from './Button';
export type { ButtonProps } from './Button';
```