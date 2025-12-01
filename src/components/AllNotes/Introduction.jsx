import React from 'react';

const SectionCard = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 mb-6">
    <h2 className="text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">{title}</h2>
    {children}
  </div>
);

const CodeBlock = ({ children }) => (
  <pre className="bg-gray-100 dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 p-4 rounded-md overflow-x-auto">
    <code>{children}</code>
  </pre>
);

const Table = ({ headers, rows }) => (
  <table className="w-full text-left border-collapse border border-gray-300 dark:border-gray-600 mb-6">
    <thead className="bg-indigo-100 dark:bg-indigo-800">
      <tr>
        {headers.map((header, idx) => (
          <th key={idx} className="border px-4 py-2 dark:border-gray-600">{header}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, idx) => (
        <tr key={idx} className="odd:bg-gray-50 dark:odd:bg-gray-700">
          {row.map((cell, i) => (
            <td key={i} className="border px-4 py-2 dark:border-gray-600">{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const Introduction = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-indigo-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-white font-sans">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-10">📘 React.js Full Notes</h1>

      <SectionCard title="⚛ What is React.js?">
        <p>
          <strong>React.js</strong> is a JavaScript library developed by <strong>Meta (Facebook)</strong> for building user interfaces, especially for <strong>Single Page Applications (SPAs)</strong>. It lets developers build <strong>reusable UI components</strong> that update efficiently.
        </p>
      </SectionCard>

      <SectionCard title="✅ Key Highlights">
        <Table
          headers={["Feature", "Description"]}
          rows={[
            ["Library, not a framework", "Focuses on UI, not full app structure"],
            ["Component-Based", "UI is split into reusable components"],
            ["Virtual DOM", "Improves performance by diffing before updating"],
            ["Declarative", "Describe what UI looks like, not how it changes"],
            ["JSX", "HTML-like syntax in JavaScript"],
            ["Fast & Scalable", "Efficient updates = responsive apps"],
            ["React Native", "Build mobile apps with React"]
          ]}
        />
      </SectionCard>

      <SectionCard title="🧠 React Component Example">
        <CodeBlock>
{`function Welcome() {
  return <h1>Hello, React!</h1>;
}`}
        </CodeBlock>
      </SectionCard>

      <SectionCard title="🔧 What Can You Build With React?">
        <ul className="list-disc pl-6 space-y-1">
          <li>Web Applications (SPAs)</li>
          <li>Dashboards</li>
          <li>Admin Panels</li>
          <li>E-commerce Sites</li>
          <li>Mobile Apps (React Native)</li>
        </ul>
      </SectionCard>

      <SectionCard title="💡 Why Use React?">
        <ul className="list-disc pl-6 space-y-1">
          <li>Easy to learn for JavaScript developers</li>
          <li>Reusable components speed up development</li>
          <li>Large community and ecosystem</li>
          <li>Works with TypeScript, Redux, GraphQL, etc.</li>
        </ul>
      </SectionCard>

      <SectionCard title="📦 Installing React with Vite">
        <ol className="list-decimal pl-6 space-y-1">
          <li>Run <code>npm create vite@latest</code></li>
          <li>Name your project</li>
          <li>Select React and JavaScript</li>
          <li><code>cd project</code></li>
          <li><code>npm install</code></li>
        </ol>
      </SectionCard>

      <SectionCard title="🧠 Other Concepts">
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>SPA:</strong> Single HTML file, dynamic updates, uses AJAX + JSON</li>
          <li><strong>MPA:</strong> Multiple HTML files, full reload on navigation</li>
          <li><strong>CBA:</strong> UI built with reusable components</li>
          <li><strong>Imperative vs Declarative:</strong> React is declarative</li>
        </ul>
      </SectionCard>

      <SectionCard title="📦 Webpack vs Rollup vs Babel">
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Webpack:</strong> Module bundler</li>
          <li><strong>Rollup:</strong> Used by Vite, better for libraries</li>
          <li><strong>Babel:</strong> Transpiles modern JS to browser-compatible code</li>
        </ul>
      </SectionCard>

      <SectionCard title="📁 React Folder Structure">
        <ul className="list-disc pl-6">
          <li><strong>node_modules/</strong> - installed packages</li>
          <li><strong>public/</strong> - static files</li>
          <li><strong>src/</strong> - components, App.jsx, main.jsx</li>
          <li><strong>index.html</strong> - root file</li>
          <li><strong>package.json</strong> - project config</li>
        </ul>
      </SectionCard>

      <SectionCard title="🧩 Key JSX & Component Concepts">
        <ul className="list-disc pl-6 space-y-1">
          <li>JSX must return one parent element</li>
          <li>Component name must start with capital letter</li>
          <li>Use .jsx or .js extension</li>
          <li>Use expressions like map(), ternary, etc. for conditional rendering</li>
        </ul>
      </SectionCard>

      <SectionCard title="🎯 Summary">
        <ul className="list-disc pl-6">
          <li>React is component-based</li>
          <li>Uses Virtual DOM</li>
          <li>JSX makes syntax simpler</li>
          <li>Highly performant via React Fiber</li>
        </ul>
      </SectionCard>
    </div>
  );
};

export default Introduction;