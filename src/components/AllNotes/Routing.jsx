import React from "react";

const Routing  = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-8 font-sans text-gray-900">
      <h1 className="text-5xl font-extrabold text-center mb-12 text-indigo-700">
        🚦 React Router Notes
      </h1>

      {/* Private Routing Section */}
      <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 mb-10">
        <h2 className="text-3xl font-bold mb-4 text-indigo-600">🔐 Private Routing</h2>
        <p className="text-lg mb-4 leading-relaxed">
          <strong>Private Routing</strong> restricts access to certain routes based on user authentication status.
          Only authenticated users can access these routes; otherwise, they get redirected to a login or error page.
        </p>
        <p className="mb-4">
          This is commonly used to protect pages like dashboards, user profiles, or admin panels.
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Requires a way to check if the user is authenticated (e.g., context, Redux state).</li>
          <li>Wraps private routes with a component that handles access control.</li>
          <li>Redirects unauthorized users to the login or an error page.</li>
        </ul>
      </section>

      {/* Nested Routing Section */}
      <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 mb-10">
        <h2 className="text-3xl font-bold mb-4 text-indigo-600">📂 Nested Routing</h2>
        <p className="text-lg mb-4 leading-relaxed">
          <strong>Nested Routing</strong> allows routes to be defined inside other routes.
          This lets you build layouts where the parent route renders common UI elements (like navigation bars or sidebars),
          and child routes render content inside that layout.
        </p>
        <p className="mb-4">
          It’s especially useful for dashboard interfaces or multi-step forms.
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Parent route renders shared UI (header, menu).</li>
          <li>Child routes render varying content within the parent layout.</li>
          <li>Child routes use the <code>Outlet</code> component to render inside the parent.</li>
        </ul>
      </section>

      {/* Summary Table */}
      <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-indigo-600">⚙️ Summary</h2>
        <table className="w-full table-auto border border-gray-300 rounded-md">
          <thead className="bg-indigo-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">Concept</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Private Routing</td>
              <td className="border border-gray-300 px-4 py-2">
                Restricts route access to authenticated users only; redirects unauthorized users.
              </td>
            </tr>
            <tr className="bg-indigo-50">
              <td className="border border-gray-300 px-4 py-2 font-semibold">Nested Routing</td>
              <td className="border border-gray-300 px-4 py-2">
                Defines child routes within parent routes to render nested UI components.
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <br /><br />
       {/* Example Code Section */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 mb-8 overflow-x-auto font-mono text-sm">
        <h2 className="text-2xl font-semibold mb-4 text-blue-600 dark:text-blue-400">
          Example React Router Setup with Private & Nested Routes
        </h2>

        <pre className="whitespace-pre-wrap">
{`import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, Link, useLocation } from "react-router-dom";

// Simulated authentication object
const fakeAuth = {
  isAuthenticated: false,
  login(cb) { fakeAuth.isAuthenticated = true; setTimeout(cb, 100); },
  logout(cb) { fakeAuth.isAuthenticated = false; setTimeout(cb, 100); }
};

// PrivateRoute component
const PrivateRoute = () => {
  const location = useLocation();
  return fakeAuth.isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

// Components for routes
const Login = () => {
  const loginUser = () => {
    fakeAuth.login(() => window.location.replace("/dashboard"));
  };
  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={loginUser}>Log in</button>
    </div>
  );
};

const Dashboard = () => (
  <div>
    <h2>Dashboard (Private Route)</h2>
    <nav>
      <Link to="profile">Profile</Link>
      <Link to="settings">Settings</Link>
    </nav>
    <Outlet />
  </div>
);

const Profile = () => <div><h3>User Profile</h3><p>Profile page inside Dashboard.</p></div>;
const Settings = () => <div><h3>Settings</h3><p>Settings page inside Dashboard.</p></div>;

const Home = () => (
  <div>
    <h1>Welcome Home</h1>
    <Link to="/dashboard">Go to Dashboard</Link>
  </div>
);

const RoutingExample = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route index element={<div>Select a tab: Profile or Settings</div>} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </Router>
);

export default RoutingExample;
`}
        </pre>
      </div>
<br />
<br />
      {/* How to Run */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 text-gray-700 dark:text-gray-300">
        <h2 className="text-2xl font-semibold mb-3 text-blue-600 dark:text-blue-400">
          How to run this example
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Install React Router DOM if you haven't already: <code>npm install react-router-dom</code></li>
          <li>Import and render the <code>RoutingExample</code> component in your app entry point</li>
          <li>Test login, access to private routes, and nested routes under dashboard</li>
        </ul>
      </div>
    </div>
  );
};

export default Routing ;
