import React from 'react';

const AllCommands = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-tr from-indigo-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-white">
      <h1 className="text-4xl font-bold mb-8 text-center">🚀 React Setup & Commands</h1>

      {/* Create React App and Vite */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="🛠 Create React App (CRA)">
          <CodeBlock>npx create-react-app my-app</CodeBlock>
          <CodeBlock>cd my-app</CodeBlock>
          <CodeBlock>npm start</CodeBlock>
        </SectionCard>

        <SectionCard title="⚡ Vite (Faster Setup)">
          <CodeBlock>npm create vite@latest my-app --template react</CodeBlock>
          <CodeBlock>cd my-app</CodeBlock>
          <CodeBlock>npm install</CodeBlock>
          <CodeBlock>npm run dev</CodeBlock>
        </SectionCard>

        {/* React Router */}
        <SectionCard title="🧭 React Router">
          <CodeBlock>npm install react-router-dom</CodeBlock>
          <p className="text-sm">Then configure routes in your app.</p>
        </SectionCard>

        {/* Axios */}
        <SectionCard title="📡 Axios">
          <CodeBlock>npm install axios</CodeBlock>
          <p className="text-sm">Use it for API requests in React components.</p>
        </SectionCard>

        {/* Toastify */}
        <SectionCard title="🔔 React Toastify">
          <CodeBlock>npm install react-toastify</CodeBlock>
          <p className="text-sm">Import and use toast for alerts/notifications.</p>
        </SectionCard>

        {/* Tailwind */}
        <SectionCard title="🎨 Tailwind CSS">
          <CodeBlock>npm install -D tailwindcss postcss autoprefixer</CodeBlock>
          <CodeBlock>npx tailwindcss init -p</CodeBlock>
          <p className="text-sm">Configure <code>tailwind.config.js</code> and import into CSS.</p>
        </SectionCard>
      </div>

      {/* Prerequisites */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">✅ Prerequisites</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Node.js (LTS version)</li>
          <li>npm (comes with Node.js)</li>
          <li>VS Code or any code editor</li>
        </ul>
      </div>

      {/* Verification */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">🔍 Verify Installation</h2>
        <CodeBlock>node -v</CodeBlock>
        <CodeBlock>npm -v</CodeBlock>
        <p className="mt-2">If not installed, download from <a href="https://nodejs.org" className="text-blue-600 underline">nodejs.org</a></p>
      </div>

      {/* Common Commands */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">📚 Common Commands</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><code>npm start</code>: CRA development server</li>
          <li><code>npm run dev</code>: Vite development server</li>
          <li><code>npm run build</code>: Build for production</li>
        </ul>
      </div>

      {/* TypeScript */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">🔡 TypeScript Setup</h2>
        <CodeBlock>npx create-react-app my-app --template typescript</CodeBlock>
      </div>
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">🔡 React router Dom-latest</h2>
        <CodeBlock> npm i react-router-dom@latest</CodeBlock>
      </div>
    </div>
  );
};

// Reusable card component
const SectionCard = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-900 shadow-md rounded-xl p-6">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    {children}
  </div>
);

// Reusable code block component
const CodeBlock = ({ children }) => (
  <pre className="bg-gray-100 dark:bg-gray-700 text-sm text-gray-800 dark:text-white p-3 rounded-md overflow-x-auto mb-2">
    <code>{children}</code>
  </pre>
);

export default AllCommands;
