import React from 'react';

const AdvanceConcepts = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-yellow-50 to-red-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-white font-sans">
      <h1 className="text-4xl font-bold text-center text-red-700 dark:text-red-300 mb-10">🚀 Advanced Concepts
      </h1>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">🧠 What is Redux?
        </h2>
        <p>Redux is a third-party state management library for JavaScript applications, commonly used with React to handle application-wide state in a predictable and centralized way.</p>
        <p className="mt-2">Redux helps manage <strong>global state</strong> — state that needs to be accessed or updated by multiple components.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">🧭 Why Use Redux?
        </h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Predictable State:</strong> Changes are handled via pure functions called reducers.</li>
          <li><strong>Centralized Store:</strong> All state is managed in one place.</li>
          <li><strong>Debugging Tools:</strong> Compatible with Redux DevTools.</li>
          <li><strong>Scalability:</strong> Helps organize state as your app grows.</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">📂 File Structure Overview
        </h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>store.js</strong> – creates the Redux store</li>
          <li><strong>actions.js</strong> – defines action creators</li>
          <li><strong>reducers.js</strong> – contains reducer functions</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">🛠 store.js
        </h2>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded"><code>{`// store.js
import { createStore } from 'redux';
import rootReducer from './reducers';

const store = createStore(rootReducer);
export default store;`}</code></pre>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">⚙ actions.js
        </h2>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded"><code>{`// actions.js
export const increment = () => ({ type: 'INCREMENT' });
export const decrement = () => ({ type: 'DECREMENT' });`}</code></pre>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">🧹 reducers.js
        </h2>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded"><code>{`// reducers.js
const initialState = { count: 0 };

const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export default counterReducer;`}</code></pre>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">🔌 App Component using Redux
        </h2>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded"><code>{`import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const App = () => {
  const { count, value } = useSelector((state) => state);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <h1>{value}</h1>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>Decrement</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      <br />
      <input type="text" placeholder="enter text" onChange={(e) => dispatch({ type: 'INPUT_VALUE', payload: e.target.value })} />
    </div>
  );
};

export default App;`}</code></pre>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-300 mb-2">🧰 Coming Up: Redux Toolkit
        </h2>
    <div className="min-h-screen px-8 py-12 bg-gradient-to-br from-yellow-50 to-red-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white font-sans">
      <h1 className="text-4xl font-extrabold text-center text-red-700 dark:text-red-400 mb-12">
        🚀 Redux Toolkit: Detailed Overview
      </h1>

      {/* What is Redux Toolkit */}
      <section className="mb-10 bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400 mb-4">
          🧠 What is Redux Toolkit?
        </h2>
        <p className="text-gray-800 dark:text-gray-300">
          Redux Toolkit (RTK) is the{" "}
          <strong>official, recommended way to write Redux logic</strong>. It
          simplifies Redux development and reduces boilerplate while keeping
          Redux principles intact.
        </p>
        <p className="mt-2 text-green-700 dark:text-green-400 font-semibold">
          ✅ RTK is built on top of Redux and abstracts complex setup and
          repetitive code.
        </p>
      </section>

      {/* Why Use Redux Toolkit */}
      <section className="mb-10 bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400 mb-4">
          🔥 Why Use Redux Toolkit?
        </h2>
        <table className="w-full text-left border border-gray-300 dark:border-gray-700 rounded-md">
          <thead className="bg-red-100 dark:bg-red-900">
            <tr>
              <th className="px-4 py-2 border border-gray-300 dark:border-gray-600">
                Feature
              </th>
              <th className="px-4 py-2 border border-gray-300 dark:border-gray-600">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                feature: "Simplified Setup",
                desc:
                  "Includes functions like configureStore, createSlice, createAsyncThunk",
              },
              {
                feature: "Less Boilerplate",
                desc:
                  "Automatically creates action types, action creators, and reducers",
              },
              {
                feature: "Built-in DevTools",
                desc: "Redux DevTools integration out of the box",
              },
              {
                feature: "Immutable Updates",
                desc:
                  "Uses Immer to write mutable-looking code with immutable updates",
              },
              {
                feature: "Async Support",
                desc: "Simplifies async logic with createAsyncThunk",
              },
            ].map(({ feature, desc }) => (
              <tr key={feature} className="hover:bg-red-50 dark:hover:bg-red-800">
                <td className="border border-gray-300 dark:border-gray-700 px-4 py-2 font-semibold">
                  {feature}
                </td>
                <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">
                  {desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Folder Structure */}
      <section className="mb-10 bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400 mb-4">
          🗂️ Recommended Folder Structure
        </h2>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm font-mono">
{`src/
├── app/
│   └── store.js        // Store setup with configureStore()
├── features/
│   ├── counter/
│   │   ├── counterSlice.js  // Logic for counter feature
│   │   └── Counter.jsx      // UI component for counter
│   └── user/
│       ├── userSlice.js
│       └── User.jsx
├── App.js
└── index.js`}
        </pre>
      </section>

      {/* Step-by-Step Setup */}
      <section className="mb-10 bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6 space-y-8">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400">
          🔧 Step-by-Step Setup Example
        </h2>

        {/* store.js */}
        <div>
          <h3 className="font-semibold mb-2">1. <code>store.js</code> – Configuring the Store</h3>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm font-mono">
{`import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});`}
          </pre>
        </div>

        {/* counterSlice.js */}
        <div>
          <h3 className="font-semibold mb-2">2. <code>counterSlice.js</code> – Creating a Slice</h3>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm font-mono">
{`import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  count: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => { state.count += 1 },
    decrement: (state) => { state.count -= 1 },
    reset: (state) => { state.count = 0 },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;`}
          </pre>
        </div>

        {/* Counter.jsx */}
        <div>
          <h3 className="font-semibold mb-2">3. <code>Counter.jsx</code> – Using Redux in a Component</h3>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm font-mono">
{`import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, reset } from './counterSlice';

const Counter = () => {
  const count = useSelector(state => state.counter.count);
  const dispatch = useDispatch();

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Count: {count}</h1>
      <button onClick={() => dispatch(increment())} className="btn">Increment</button>
      <button onClick={() => dispatch(decrement())} className="btn mx-2">Decrement</button>
      <button onClick={() => dispatch(reset())} className="btn">Reset</button>
    </div>
  );
};

export default Counter;`}
          </pre>
        </div>

        {/* index.js */}
        <div>
          <h3 className="font-semibold mb-2">4. <code>index.js</code> – Wrapping App with Provider</h3>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm font-mono">
{`import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
);`}
          </pre>
        </div>
      </section>

      {/* Bonus Async */}
      <section className="mb-10 bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400 mb-4">
          ⚙️ Bonus: Async Actions with <code>createAsyncThunk</code>
        </h2>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto text-sm font-mono">
{`import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchUsers = createAsyncThunk('user/fetchUsers', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/users');
  return response.data;
});

const userSlice = createSlice({
  name: 'user',
  initialState: { users: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => { state.status = 'failed'; });
  },
});
export default userSlice.reducer;`}
        </pre>
      </section>

      {/* Summary */}
      <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400 mb-4">
          ✅ Summary
        </h2>
        <table className="w-full text-left border border-gray-300 dark:border-gray-700 rounded-md">
          <thead className="bg-red-100 dark:bg-red-900">
            <tr>
              <th className="px-4 py-2 border border-gray-300 dark:border-gray-600">Concept</th>
              <th className="px-4 py-2 border border-gray-300 dark:border-gray-600">Description</th>
            </tr>
          </thead>
          <tbody>
            {[
              { concept: "createSlice", desc: "Automatically creates actions and reducers" },
              { concept: "configureStore", desc: "Simplifies store setup" },
              { concept: "createAsyncThunk", desc: "Manages async logic like API calls" },
              { concept: "useSelector", desc: "Read state from the Redux store" },
              { concept: "useDispatch", desc: "Dispatch actions to update state" },
            ].map(({ concept, desc }) => (
              <tr
                key={concept}
                className="hover:bg-red-50 dark:hover:bg-red-800"
              >
                <td className="border border-gray-300 dark:border-gray-700 px-4 py-2 font-semibold">{concept}</td>
                <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
      </div>
    </div>
  );
};

export default AdvanceConcepts;
