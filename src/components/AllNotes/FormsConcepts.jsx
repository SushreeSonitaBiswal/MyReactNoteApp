import React from "react";

const FormsConcepts = () => {
  return (
    <div className="min-h-screen px-8 py-12 bg-gradient-to-br from-green-50 to-teal-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white font-sans">
      <h1 className="text-4xl font-extrabold text-center text-teal-700 dark:text-teal-300 mb-12">
        📝 React Forms: Controlled vs Uncontrolled
      </h1>

      {/* Controlled Forms */}
      <section className="mb-10 bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-teal-600 dark:text-teal-400 mb-4">
          Controlled Forms
        </h2>
        <p>
          Controlled forms are React forms where the form data is handled by React state. The form inputs derive their value from state and update the state on every change.
        </p>
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li>Form data is fully controlled by React state.</li>
          <li>Input values are set via <code>value</code> prop.</li>
          <li>On every user input, state is updated via <code>onChange</code> handler.</li>
          <li>Enables instant validation, conditionally enabling buttons, and dynamic inputs.</li>
        </ul>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md mt-4 overflow-x-auto text-sm font-mono">
{`function ControlledForm() {
  const [name, setName] = React.useState('');

  return (
    <input
      type="text"
      value={name}
      onChange={e => setName(e.target.value)}
      placeholder="Enter your name"
    />
  );
}`}
        </pre>
      </section>

      {/* Uncontrolled Forms */}
      <section className="mb-10 bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-teal-600 dark:text-teal-400 mb-4">
          Uncontrolled Forms
        </h2>
        <p>
          Uncontrolled forms rely on the DOM to handle form data. Instead of storing form input values in React state, they use refs to access values directly from the DOM.
        </p>
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li>Form data is handled by the DOM, not React state.</li>
          <li>Use <code>ref</code> to get input values on form submission or events.</li>
          <li>Less React code, useful for simple forms or integrating with non-React code.</li>
          <li>Harder to do instant validation or conditional rendering.</li>
        </ul>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md mt-4 overflow-x-auto text-sm font-mono">
{`function UncontrolledForm() {
  const inputRef = React.useRef();

  const handleSubmit = () => {
    alert('Input value: ' + inputRef.current.value);
  };

  return (
    <>
      <input type="text" ref={inputRef} placeholder="Enter your name" />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}`}
        </pre>
      </section>

      {/* Key Differences */}
      <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-teal-600 dark:text-teal-400 mb-4">
          🔍 Controlled vs Uncontrolled: Key Differences
        </h2>
        <table className="w-full text-left border border-gray-300 dark:border-gray-700 rounded-md">
          <thead className="bg-teal-100 dark:bg-gray-700">
            <tr>
              <th className="border border-gray-300 dark:border-gray-600 px-3 py-2">Feature</th>
              <th className="border border-gray-300 dark:border-gray-600 px-3 py-2">Controlled</th>
              <th className="border border-gray-300 dark:border-gray-600 px-3 py-2">Uncontrolled</th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                feature: "Data Handling",
                controlled: "Stored in React state",
                uncontrolled: "Handled by the DOM",
              },
              {
                feature: "Value Access",
                controlled: "Via state and props",
                uncontrolled: "Via refs",
              },
              {
                feature: "Validation",
                controlled: "Easy to validate dynamically",
                uncontrolled: "Harder to validate on input",
              },
              {
                feature: "Code Complexity",
                controlled: "More code, more control",
                uncontrolled: "Less code, simpler",
              },
              {
                feature: "Use Cases",
                controlled: "Complex forms needing validation",
                uncontrolled: "Simple forms or quick integrations",
              },
            ].map(({ feature, controlled, uncontrolled }) => (
              <tr
                key={feature}
                className="hover:bg-teal-50 dark:hover:bg-teal-900"
              >
                <td className="border border-gray-300 dark:border-gray-700 px-3 py-2 font-semibold">{feature}</td>
                <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">{controlled}</td>
                <td className="border border-gray-300 dark:border-gray-700 px-3 py-2">{uncontrolled}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default FormsConcepts;
