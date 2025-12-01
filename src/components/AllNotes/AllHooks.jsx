import React, { useState, useRef, useReducer, useContext, createContext } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

const ThemeContext = createContext();

const AllHooks = () => {
  return (
    
      <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-green-50 to-teal-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white font-sans">
        <h1 className="text-4xl font-bold text-center text-teal-700 dark:text-teal-300 mb-10">
          ⚛️ React Hooks with Examples
        </h1>

        <div className="mb-8 max-w-3xl mx-auto text-justify">
          <h2 className="text-2xl font-semibold mb-3">React Hooks</h2>
          <p>
            Hooks allow functional components to have state and side effects.
            Some common hooks include:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li><strong>useState:</strong> To manage local component state.</li>
            <li><strong>useEffect:</strong> To manage side effects like fetching data or subscribing to events.</li>
            <li><strong>useContext:</strong> For context API, sharing data without passing props explicitly.</li>
          </ul>
        </div>

        {/* useState Example */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3 text-teal-600 dark:text-teal-300">1. useState</h2>
          <p>Adds state to functional components. Returns a state value and a setter.</p>
          <UseStateExample />
        </section>

        {/* useRef Example */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3 text-teal-600 dark:text-teal-300">2. useRef</h2>
          <p>
            Provides a mutable ref object that persists across renders. Useful for DOM references and
            mutable values without causing re-renders.
          </p>
          <UseRefExample />
        </section>

        {/* useReducer Example */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3 text-teal-600 dark:text-teal-300">3. useReducer</h2>
          <p>Alternative to useState for complex state logic. Returns state and dispatch to trigger updates.</p>
          <UseReducerExample />
        </section>

        {/* useContext Example */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3 text-teal-600 dark:text-teal-300">4. useContext (Context API)</h2>
          <p>Access context values without passing props manually through component tree.</p>
          <ThemeContext.Provider value={{ background: "#004d40", color: "#e0f2f1" }}>
            <UseContextExample />
          </ThemeContext.Provider>
        </section>

        {/* useNavigate Example */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3 text-teal-600 dark:text-teal-300">5. useNavigate (React Router)</h2>
          <p>Programmatic navigation between routes in React Router v6+.</p>
          <Routes>
            <Route path="/" element={<NavigateHome />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </section>
      </div>
    
  );
};

// useState example component
const UseStateExample = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="mt-3">
      <p className="mb-2">Count: {count}</p>
      <button
        className="btn bg-teal-600 text-white px-4 py-2 rounded mr-2"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
      <button
        className="btn bg-gray-300 text-gray-900 px-4 py-2 rounded"
        onClick={() => setCount(0)}
      >
        Reset
      </button>
    </div>
  );
};

// useRef example component
const UseRefExample = () => {
  const inputRef = useRef(null);

  return (
    <div className="mt-3">
      <input
        ref={inputRef}
        type="text"
        placeholder="Focus me with button"
        className="border border-gray-400 px-3 py-2 rounded w-full mb-2"
      />
      <button
        className="btn bg-teal-600 text-white px-4 py-2 rounded"
        onClick={() => inputRef.current.focus()}
      >
        Focus Input
      </button>
    </div>
  );
};

// useReducer example component
const initialState = { count: 0 };
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}
const UseReducerExample = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="mt-3">
      <p className="mb-2">Count: {state.count}</p>
      <button
        className="btn bg-teal-600 text-white px-4 py-2 rounded mr-2"
        onClick={() => dispatch({ type: "increment" })}
      >
        Increment
      </button>
      <button
        className="btn bg-teal-600 text-white px-4 py-2 rounded mr-2"
        onClick={() => dispatch({ type: "decrement" })}
      >
        Decrement
      </button>
      <button
        className="btn bg-gray-300 text-gray-900 px-4 py-2 rounded"
        onClick={() => dispatch({ type: "reset" })}
      >
        Reset
      </button>
    </div>
  );
};

// useContext example component
const UseContextExample = () => {
  const theme = useContext(ThemeContext);
  return (
    <div
      className="p-4 rounded"
      style={{ backgroundColor: theme.background, color: theme.color, maxWidth: 300 }}
    >
      <p>This box uses context for colors!</p>
      <button className="btn bg-white text-teal-900 px-4 py-2 rounded mt-2">
        Themed Button
      </button>
    </div>
  );
};

// useNavigate example components
const NavigateHome = () => {
  const navigate = useNavigate();
  return (
    <div className="p-6 max-w-md mx-auto mt-10 bg-white rounded shadow">
      <p>This is the home page.</p>
      <button
        className="btn bg-teal-600 text-white px-4 py-2 rounded mt-2"
        onClick={() => navigate("/about")}
      >
        Go to About
      </button>
    </div>
  );
};
const AboutPage = () => {
  const navigate = useNavigate();
  return (
    <div className="p-6 max-w-md mx-auto mt-10 bg-white rounded shadow">
      <p>This is the about page.</p>
      <button
        className="btn bg-teal-600 text-white px-4 py-2 rounded mt-2"
        onClick={() => navigate("/")}
      >
        Go to Home
      </button>
    </div>
  );
};

export default AllHooks;
