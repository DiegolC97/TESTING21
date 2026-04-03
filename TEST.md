# Testing

This document describes the testing strategy, tooling setup, and conventions for the TESTEST application.

## Overview

Testing is organised into three layers:

| Layer | Tool | Scope |
|-------|------|-------|
| Unit | Vitest | Utility functions, custom hooks, isolated logic |
| Component | React Testing Library + Vitest | Individual React components |
| End-to-End | Playwright | Full user flows in a real browser |

---

## Setup

### Install dependencies

```bash
# Unit & component testing
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom

# End-to-end testing
npm install -D @playwright/test
npx playwright install
```

### Vitest configuration

Add a `vitest.config.ts` at the project root:

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

### Test setup file

```typescript
// src/test/setup.ts
import '@testing-library/jest-dom';
```

### npm scripts

Add the following entries to `package.json`:

```json
{
  "scripts": {
    "test":        "vitest run",
    "test:watch":  "vitest",
    "test:ui":     "vitest --ui",
    "test:e2e":    "playwright test"
  }
}
```

---

## Project Structure

```
├── src/
│   ├── components/
│   │   └── Button/
│   │       ├── Button.tsx
│   │       └── Button.test.tsx   # Co-located component test
│   ├── lib/
│   │   ├── utils.ts
│   │   └── utils.test.ts         # Co-located unit test
│   └── test/
│       └── setup.ts              # Global test setup
├── e2e/
│   └── home.spec.ts              # Playwright end-to-end tests
└── vitest.config.ts
```

Tests live **next to the source file they cover**. End-to-end tests live in the top-level `e2e/` directory.

---

## Writing Tests

### Unit test — utility function

```typescript
// src/lib/utils.test.ts
import { describe, it, expect } from 'vitest';
import { formatCurrency } from './utils';

describe('formatCurrency', () => {
  it('formats a positive number as USD', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });

  it('formats zero correctly', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });
});
```

### Component test — React Testing Library

```typescript
// src/components/Button/Button.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders its label', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
```

### End-to-end test — Playwright

```typescript
// e2e/home.spec.ts
import { test, expect } from '@playwright/test';

test('home page loads and shows heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
```

---

## Conventions

- **File naming**: `*.test.ts` / `*.test.tsx` for unit and component tests; `*.spec.ts` for end-to-end tests.
- **Describe blocks**: Name after the module or component under test.
- **Assertions**: Prefer semantic queries (`getByRole`, `getByLabelText`) over `getByTestId`.
- **Mocking**: Use `vi.fn()` for function mocks and `vi.mock()` for module mocks — keep mocks as close to the test as possible.
- **Coverage**: Run `vitest run --coverage` (requires `@vitest/coverage-v8`) to generate a coverage report.

---

## Running Tests

```bash
# Run all unit and component tests once
npm test

# Run in watch mode during development
npm run test:watch

# Open the Vitest UI (interactive browser-based runner)
npm run test:ui

# Run end-to-end tests
npm run test:e2e
```

---

## Resources

- [Vitest documentation](https://vitest.dev)
- [React Testing Library documentation](https://testing-library.com/docs/react-testing-library/intro)
- [Playwright documentation](https://playwright.dev)
- [Next.js testing guide](https://nextjs.org/docs/app/building-your-application/testing)
