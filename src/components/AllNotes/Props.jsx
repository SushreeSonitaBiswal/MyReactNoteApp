import React from 'react';

const SectionCard = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 mb-6">
    <h2 className="text-xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">{title}</h2>
    {children}
  </div>
);

const CodeBlock = ({ children }) => (
  <pre className="bg-gray-100 dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 p-4 rounded-md overflow-x-auto mb-4">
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

const PropsExplanation = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-indigo-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-white font-sans">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-10">🔥 Props in React</h1>

      <SectionCard title="📌 What are Props in React?">
        <p>
          <strong>Props</strong> (short for 'Properties') are used to pass data from a parent component to a child component in React. They are <strong>immutable</strong> and enable <strong>component reusability</strong> by dynamically changing the values passed.
        </p>
      </SectionCard>

      <SectionCard title="🛠 How Do Props Work?">
        <ul className="list-disc pl-6 space-y-1">
          <li>Props are passed from a parent to a child component.</li>
          <li>Child component receives props as function arguments.</li>
          <li>Props are read-only and cannot be modified by the child.</li>
        </ul>
      </SectionCard>

      <SectionCard title="📝 Basic Example of Props">
        <CodeBlock>
{`const Greeting = (props) => {
  return <h1>Hello, {props.name}!</h1>;
};

const App = () => {
  return <Greeting name="John" />;
};

export default App;`}
        </CodeBlock>
        <p>
          The <code>Greeting</code> component receives a prop <code>name</code> and displays it. <code>App</code> passes <code>"John"</code> as the value.
        </p>
      </SectionCard>

      <SectionCard title="🔹 Using Props with Multiple Values">
        <CodeBlock>
{`const StudentInfo = (props) => {
  return (
    <div>
      <h2>Student Name: {props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Subject: {props.subject}</p>
    </div>
  );
};

const App = () => {
  return <StudentInfo name="Alice" age={20} subject="Mathematics" />;
};

export default App;`}
        </CodeBlock>
        <p>Props allow passing multiple values like strings, numbers, arrays, objects, and even functions.</p>
      </SectionCard>

      <SectionCard title="🎯 Destructuring Props (Cleaner Syntax)">
        <CodeBlock>
{`const StudentInfo = ({ name, age, subject }) => {
  return (
    <div>
      <h2>Student Name: {name}</h2>
      <p>Age: {age}</p>
      <p>Subject: {subject}</p>
    </div>
  );
};

const App = () => {
  return <StudentInfo name="Alice" age={20} subject="Mathematics" />;
};

export default App;`}
        </CodeBlock>
        <p>Destructuring props improves readability and reduces repetition of <code>props.</code>.</p>
      </SectionCard>

      <SectionCard title="📌 Props vs. State">
        <Table
          headers={["Feature", "Props", "State"]}
          rows={[
            ["Definition", "Used to pass data from parent to child", "Used to manage a component's local data"],
            ["Mutability", "Immutable (read-only)", "Mutable (with setState/useState)"],
            ["Usage", "Passed from parent", "Used within the component"],
            ["Example", "<Greeting name='John' />", "const [count, setCount] = useState(0)"]
          ]}
        />
      </SectionCard>

      <SectionCard title="🧠 10 Key Points About Props">
        <ul className="list-decimal pl-6 space-y-2">
          <li><strong>Props are Read-Only:</strong> Immutable in child components, updated via parent state.</li>
          <li><strong>Used to Pass Data:</strong> Parent to child, including strings, objects, arrays, and functions.</li>
          <li><strong>Can Be Functions:</strong> Useful for callbacks or event handling in parent components.</li>
          <li><strong>Immutable:</strong> Changes to props must happen in parent.</li>
          <li><strong>Access via Object:</strong> Accessed using <code>props.property</code>.</li>
          <li><strong>Enable Dynamic Rendering:</strong> One component behaves differently based on props.</li>
          <li><strong>Default Props:</strong>
            <CodeBlock>
{`MyComponent.defaultProps = {
  name: "Default Name",
};`}
            </CodeBlock>
          </li>
          <li><strong>Nested Props:</strong>
            <CodeBlock>
{`<Child user={{ name: "John", age: 30 }} />`}
            </CodeBlock>
          </li>
          <li><strong>Prop Types Validation:</strong>
            <CodeBlock>
{`import PropTypes from "prop-types";

function MyComponent({ name }) {
  return <div>{name}</div>;
}

MyComponent.propTypes = {
  name: PropTypes.string.isRequired,
};`}
            </CodeBlock>
          </li>
          <li><strong>Props Spread:</strong>
            <CodeBlock>
{`<Child {...props} />`}
            </CodeBlock>
          </li>
        </ul>
      </SectionCard>
    </div>
  );
};

export default PropsExplanation;
