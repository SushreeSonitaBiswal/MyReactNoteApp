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

const Prerequisites = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-yellow-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-white font-sans">
      <h1 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-300 mb-10">🔍 JavaScript Fundamentals: Q&A</h1>

      <SectionCard title="1. What do you mean by Spread Operator and Rest Parameter?">
        <h3 className="text-lg font-semibold">Spread Operator</h3>
        <p>The <code>...</code> operator used to expand elements of an iterable (array, object, string).</p>
        <h3 className="text-lg font-semibold mt-4">Rest Parameter</h3>
        <p>The <code>...</code> operator used to gather remaining parameters into an array in function arguments.</p>
      </SectionCard>

      <SectionCard title="2. Difference between Rest Parameter and Spread Operator">
        <Table
          headers={["Feature", "Rest Parameter", "Spread Operator"]}
          rows={[
            ["Symbol", "...", "..."],
            ["Purpose", "Gathers elements into an array", "Spreads elements out"],
            ["Used in", "Function parameters, destructuring", "Function calls, literals"],
            ["Direction", "Gather", "Spread"]
          ]}
        />
      </SectionCard>

      <SectionCard title="3. What do you mean by Destructuring?">
        <p><mark>Destructuring</mark> extracts values from arrays or objects into separate variables.</p>
      </SectionCard>

      <SectionCard title="4. What is Array and Object Destructuring?">
        <h3 className="text-lg font-semibold">Array Destructuring</h3>
        <p>Extract values from array by index order.</p>
        <CodeBlock>{`const [a, b] = [1, 2];
console.log(a); // 1
console.log(b); // 2`}</CodeBlock>

        <h3 className="text-lg font-semibold mt-4">Object Destructuring</h3>
        <p>Extract values from an object using property names.</p>
        <CodeBlock>{`const { name, age } = { name: 'Sundari', age: 22 };
console.log(name); // Sundari
console.log(age);  // 22`}</CodeBlock>
      </SectionCard>

      <SectionCard title="5. Difference between Array and Object Destructuring">
        <Table
          headers={["Feature", "Array Destructuring", "Object Destructuring"]}
          rows={[
            ["Data type used on", "Arrays", "Objects"],
            ["Matching is based on", "Index", "Property name"],
            ["Syntax", "const [a, b] = arr", "const { x, y } = obj"],
            ["Order matters?", "✅ Yes", "❌ No"],
            ["Can rename variables?", "🚫 No", "✅ Yes: { name: userName }"]
          ]}
        />
      </SectionCard>

      <SectionCard title="6. 🔄 Types of Export in JavaScript">
        <h3 className="text-lg font-semibold">⿡ Default Export</h3>
        <p>Only one default export allowed per module.</p>
        <CodeBlock>{`const myFunction = () => console.log("Hello");
export default myFunction;`}</CodeBlock>

        <h3 className="text-lg font-semibold">⿢ Named Export</h3>
        <p>Multiple named exports allowed.</p>
        <CodeBlock>{`export const greet = () => console.log("Hi");
export const sum = (a, b) => a + b;`}</CodeBlock>
      </SectionCard>

      <SectionCard title="7–10. Modules, Packages, Libraries & Frameworks">
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Module:</strong> A file containing reusable code.</li>
          <li><strong>Package:</strong> A bundle of modules (with package.json).</li>
          <li><strong>Library:</strong> Collection of packages solving specific problems (e.g. React).</li>
          <li><strong>Framework:</strong> Structured set of libraries and tools (e.g. Angular).</li>
        </ul>
      </SectionCard>

      <SectionCard title="11. 🔁 Importing & Exporting">
        <h3 className="text-lg font-semibold">📥 Default Import</h3>
        <CodeBlock>{`import myFunc from './module';
myFunc();`}</CodeBlock>

        <h3 className="text-lg font-semibold">📥 Named Import</h3>
        <CodeBlock>{`import { greet, sum } from './module';
greet();
console.log(sum(2, 3));`}</CodeBlock>

        <h3 className="text-lg font-semibold">📊 Default vs Named Export Comparison</h3>
        <Table
          headers={["Feature", "Default Export", "Named Export"]}
          rows={[
            ["Number of Exports", "Only one", "Multiple"],
            ["Import Syntax", "import myFunc", "import { myFunc }"],
            ["Flexibility", "Any name allowed", "Exact name or alias"],
            ["Use Case", "Main export", "Multiple utilities"]
          ]}
        />

        <h3 className="text-lg font-semibold">🌟 Combining Both</h3>
        <CodeBlock>{`// module.js
const def = () => console.log("Default");
const named1 = () => console.log("Named 1");
const named2 = () => console.log("Named 2");
export default def;
export { named1, named2 };`}</CodeBlock>

        <h3 className="text-lg font-semibold">📥 Importing Combined Exports</h3>
        <CodeBlock>{`import def from './module';
import { named1, named2 } from './module';
def();
named1();
named2();`}</CodeBlock>

        <h4 className="text-md font-semibold mt-4">⚠ Remember:</h4>
        <p>Use <code>&lt;script type="module" src="main.js"&gt;</code> in browser for ES Modules.</p>
      </SectionCard>
    </div>
  );
};

export default Prerequisites;
