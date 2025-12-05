# Styling Guide: Alternatives to Inline Styles

This project uses **CSS Modules** as the primary styling approach. This guide explains the styling options available and how to use them.

## ✅ Current Approach: CSS Modules

CSS Modules provide **component-scoped styles** with zero runtime overhead. They're perfect for React applications and work seamlessly with Vite.

### Benefits:
- ✅ **Scoped styles** - No style conflicts between components
- ✅ **Type-safe** - TypeScript autocomplete for class names
- ✅ **Zero runtime cost** - Styles are processed at build time
- ✅ **Easy to maintain** - Styles live next to components
- ✅ **Built into Vite** - No additional dependencies needed

### How to Use:

1. **Create a CSS Module file** (e.g., `ComponentName.module.css`):
```css
.container {
  display: flex;
  flex-direction: column;
  padding: 16px;
}

.title {
  font-size: 18px;
  font-weight: 600;
  color: #212529;
}
```

2. **Import and use in your component**:
```tsx
import styles from './ComponentName.module.css';

function Component() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Title</h1>
    </div>
  );
}
```

3. **TypeScript support** is automatically configured via `src/vite-env.d.ts`

### Examples in this project:
- `src/components/panels/SandboxPanel.module.css`
- `src/components/flow/SidebarNodes.module.css`

---

## Other Styling Options (Not Currently Used)

### 1. Styled Components (CSS-in-JS)
**Best for:** Dynamic styles, theme-based applications

```bash
npm install styled-components
npm install --save-dev @types/styled-components
```

```tsx
import styled from 'styled-components';

const Button = styled.button`
  background-color: #007bff;
  color: white;
  padding: 12px 16px;
  border: none;
  border-radius: 6px;
  
  &:hover {
    background-color: #0056b3;
  }
  
  &:disabled {
    background-color: #6c757d;
  }
`;
```

**Pros:** Dynamic styles, theme support, great DX  
**Cons:** Runtime overhead, larger bundle size

---

### 2. Tailwind CSS (Utility-First)
**Best for:** Rapid prototyping, utility-based styling

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

```tsx
<div className="flex flex-col p-4 bg-white rounded-lg shadow-md">
  <h1 className="text-xl font-semibold text-gray-900">Title</h1>
</div>
```

**Pros:** Very fast development, consistent design system  
**Cons:** Large CSS bundle, learning curve, less semantic

---

### 3. Regular CSS Files
**Best for:** Simple projects, global styles

```css
/* styles.css */
.container {
  display: flex;
  padding: 16px;
}
```

```tsx
import './styles.css';

<div className="container">...</div>
```

**Pros:** Simple, no build step needed  
**Cons:** Global scope, potential conflicts, harder to maintain

---

### 4. CSS-in-JS Libraries (Emotion, etc.)
**Best for:** Component libraries, dynamic theming

Similar to styled-components but with different APIs.

---

## Migration Strategy

If you want to migrate existing inline styles to CSS Modules:

1. **Create a `.module.css` file** for each component
2. **Move inline styles** to CSS classes
3. **Replace `style={}` props** with `className={styles.className}`
4. **Use CSS variables** for dynamic values if needed:

```tsx
// For dynamic values, you can still use inline styles sparingly
<div 
  className={styles.container}
  style={{ '--custom-color': color } as React.CSSProperties}
>
```

---

## Best Practices

1. **One CSS Module per component** - Keep styles co-located
2. **Use semantic class names** - `.container`, `.header`, not `.div1`, `.div2`
3. **Leverage CSS features** - Use `:hover`, `:disabled`, etc. instead of JavaScript
4. **Keep global styles minimal** - Use `index.css` only for reset/base styles
5. **Use CSS variables** for theming when needed

---

## Current Project Structure

```
src/
├── components/
│   ├── panels/
│   │   ├── SandboxPanel.tsx
│   │   └── SandboxPanel.module.css  ✅ CSS Module
│   └── flow/
│       ├── SidebarNodes.tsx
│       └── SidebarNodes.module.css  ✅ CSS Module
├── index.css                         ✅ Global styles
└── vite-env.d.ts                    ✅ TypeScript declarations
```

---

## Need Help?

- [CSS Modules Documentation](https://github.com/css-modules/css-modules)
- [Vite CSS Modules](https://vitejs.dev/guide/features.html#css-modules)
- [React Styling Guide](https://react.dev/learn/conditional-rendering)

