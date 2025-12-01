import React from 'react';

const ExtraConcepts = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-white font-sans">
      <h1 className="text-4xl font-bold text-center text-purple-700 dark:text-purple-300 mb-10">🧠 Extra Concepts</h1>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-purple-600 dark:text-purple-300 mb-2">💡 Debouncing in React</h2>
        <p className="mb-3">
          Debouncing ensures that a function is called only after a specified delay since the last event trigger. This is commonly used in scenarios like search inputs to avoid excessive function calls.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Event is triggered (e.g., typing in an input)</li>
          <li>A delay timer is started</li>
          <li>If another event occurs before the timer ends, the timer resets</li>
          <li>If no further events occur, the function is executed after the delay</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-purple-600 dark:text-purple-300 mb-2">⚡ Throttling in React</h2>
        <p className="mb-3">
          Throttling limits how often a function can run. It ensures that a function runs at most once in a specified time interval, regardless of how many times an event occurs.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Executes function immediately on first call</li>
          <li>Ignores subsequent calls during the defined interval</li>
          <li>After the interval ends, it allows the next execution</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-purple-600 dark:text-purple-300 mb-4">🔍 Debouncing vs Throttling</h2>
        <table className="w-full table-auto text-sm text-left border border-gray-300 dark:border-gray-700">
          <thead className="bg-purple-100 dark:bg-gray-700">
            <tr>
              <th className="border border-gray-300 dark:border-gray-600 px-3 py-2">Feature</th>
              <th className="border border-gray-300 dark:border-gray-600 px-3 py-2">Debouncing</th>
              <th className="border border-gray-300 dark:border-gray-600 px-3 py-2">Throttling</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Execution Timing</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">After delay from last event</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">At regular intervals</td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Event Frequency</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Single execution after burst</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Repeated execution</td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Use Cases</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Input fields, search</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Scroll, resize, drag</td>
            </tr>
            <tr>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Goal</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Reduce excessive calls</td>
              <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">Limit call rate</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-purple-600 dark:text-purple-300 mb-2">🧼 Pure vs Impure Functions</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Pure Function:</strong> Always returns the same output for the same input. No side effects.</li>
          <li><strong>Impure Function:</strong> Output may vary for same input due to external states or side effects.</li>
        </ul>
        <p className="mt-4">
          React's <code>useMemo</code> hook is useful for optimizing pure function computations by memoizing their results.
        </p>
      </div>
    </div>
  );
};

export default ExtraConcepts;
