import React from "react";

const ConditionalRendering  = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white font-sans">
      <h1 className="text-4xl font-bold text-center text-purple-700 dark:text-purple-300 mb-10">
        🎭 Conditional Rendering in React
      </h1>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-300">
          What is Conditional Rendering?
        </h2>
        <p>
          Conditional rendering in React allows you to render different UI elements or components based on certain conditions or state values.
          It's similar to how conditions work in JavaScript but used to decide what React should render on the screen.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8 font-mono text-sm overflow-x-auto">
        <h2 className="text-2xl font-semibold mb-4 text-purple-600 dark:text-purple-300">
          Common Conditional Rendering Techniques
        </h2>

        <pre className="whitespace-pre-wrap">
{`// 1. Using if-else statement
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  } else {
    return <h1>Please sign up.</h1>;
  }
}

// 2. Using Ternary Operator
const Greeting = ({ isLoggedIn }) => (
  isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please sign up.</h1>
);

// 3. Using Logical && operator
const Notification = ({ hasMessages }) => (
  <div>
    {hasMessages && <p>You have new messages!</p>}
  </div>
);

// 4. Using Switch Case (for multiple conditions)
function StatusMessage({ status }) {
  switch(status) {
    case 'loading':
      return <p>Loading...</p>;
    case 'success':
      return <p>Data fetched successfully!</p>;
    case 'error':
      return <p>Error fetching data.</p>;
    default:
      return null;
  }
}`}
        </pre>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 text-gray-700 dark:text-gray-300">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-300">
          Why Use Conditional Rendering?
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>To dynamically show or hide components or elements based on user actions or app state.</li>
          <li>Helps create interactive UIs that respond to different scenarios.</li>
          <li>Makes the UI flexible and reusable.</li>
        </ul>
      </div>
    </div>
  );
};

export default ConditionalRendering ;
