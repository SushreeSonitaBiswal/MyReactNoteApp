import React from 'react';

const Fragments = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:to-gray-800 p-6 text-gray-800 dark:text-white">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center">📌 React Fragments</h1>

        {/* Date Note */}
        <div className="text-right text-sm text-gray-500 dark:text-gray-400">🗓️ April 30</div>

        {/* Key Section */}
        <SectionCard title="🔑 Key in React">
          <p>
            A <strong>key</strong> is used to give a unique identity to elements in a list. It helps React
            identify which items have changed, are added, or are removed.
          </p>
        </SectionCard>

        {/* Fragment Overview */}
        <SectionCard title="📦 What is a Fragment?">
          <ul className="list-disc pl-5 space-y-1">
            <li>A Fragment is a wrapper container in React.</li>
            <li>It avoids adding extra nodes to the DOM.</li>
            <li>It acts like a parent without rendering a real DOM element.</li>
            <li>Useful when you want to group elements without introducing extra markup.</li>
          </ul>
        </SectionCard>

        {/* Fragment Types */}
        <SectionCard title="🧩 Types of Fragments">
          <h3 className="font-semibold mt-2">1️⃣ Empty Fragment</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>Provided by JavaScript (JSX syntax).</li>
            <li>Cannot accept any props.</li>
          </ul>
          <CodeBlock>
{`return (
  <>
    <h1>Hello</h1>
    <p>This is inside an empty fragment</p>
  </>
);`}
          </CodeBlock>

          <h3 className="font-semibold mt-4">2️⃣ React.Fragment</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>Provided by React explicitly.</li>
            <li>Can accept only one prop: <code>key</code>.</li>
          </ul>
          <CodeBlock>
{`return (
  <React.Fragment key={index}>
    <h1>{item}</h1>
    <p>{index}</p>
  </React.Fragment>
);`}
          </CodeBlock>
        </SectionCard>

        {/* Optional Notes */}
        <div className="bg-yellow-100 dark:bg-yellow-800 p-4 rounded-lg text-sm">
          💡 <strong>Note:</strong> Using Fragments helps keep your DOM clean and improves performance by avoiding unnecessary wrapper divs.
        </div>
      </div>
    </div>
  );
};

// Reusable Card Section
const SectionCard = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-900 shadow-md rounded-xl p-6">
    <h2 className="text-xl font-semibold mb-2">{title}</h2>
    {children}
  </div>
);

// Reusable Code Block
const CodeBlock = ({ children }) => (
  <pre className="bg-gray-100 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-100 p-3 rounded-md overflow-x-auto mt-2 mb-4">
    <code>{children}</code>
  </pre>
);

export default Fragments;
