'use client';

import { useState } from 'react';

export default function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <main className="container">
      <div className="hero">
        <h1>Welcome to TESTEST</h1>
        <p>A modern Next.js application built with TypeScript</p>
        
        <div className="features">
          <div className="feature">
            <h3>⚡ Next.js 14</h3>
            <p>Latest React framework with App Router</p>
          </div>
          <div className="feature">
            <h3>🔷 TypeScript</h3>
            <p>Type-safe development experience</p>
          </div>
          <div className="feature">
            <h3>🎨 Modern Tooling</h3>
            <p>ESLint and Prettier configured</p>
          </div>
        </div>

        <div className="counter">
          <h2>Interactive Counter</h2>
          <div className="counter-controls">
            <button onClick={() => setCount(count - 1)}>-</button>
            <span className="count">{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
          <button 
            className="reset-btn"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>

        <div className="links">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            📖 Documentation
          </a>
          <a
            href="https://github.com/vercel/next.js"
            target="_blank"
            rel="noopener noreferrer"
          >
            🐙 GitHub
          </a>
        </div>
      </div>
    </main>
  );
}