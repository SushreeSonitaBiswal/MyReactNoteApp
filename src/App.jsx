import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Home from './components/pages/Home';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import AllNotes from './components/Navbar/AllNotes';
import Layout from './Layout';  
import './index.css';
import AllCommands from './components/AllNotes/AllCommands';
import AllHooks from './components/AllNotes/AllHooks';
import AllProjects from './components/AllNotes/AllProjects';
import AllTask from './components/AllNotes/AllTask';
import ConditionalRendering from './components/AllNotes/ConditionalRendering';
import Forms from './components/AllNotes/FormsConcepts';
import Fragments from './components/AllNotes/Fragments';
import Introduction from './components/AllNotes/Introduction';
import Prerequisites from './components/AllNotes/Prerequisites';
import Props from './components/AllNotes/Props';
import Routing from './components/AllNotes/Routing';
import ProtectedRoute from './components/PrivateRouting/ProtectedRoute';
import AdvanceConcepts from './components/AllNotes/AdvanceConcepts';

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/',
         element: <Home />
         },
      { path: '/about',
         element: <About /> 
        },
      { path: '/contact',
         element: <Contact/>
         },
      { path: '/login',
         element: <Login />
         },
      {
        path: '/register',
        element: <Register/>
      },
      {
        path:'/allnotes',
        element: <ProtectedRoute><AllNotes/> </ProtectedRoute>,
        children:[
          {
            path:'/allnotes/advanceconcepts',
            element:<AdvanceConcepts/> 
          },
          {
            path:'/allnotes/allcommands',
            element:<AllCommands/> 
          },
          {
            path:'/allnotes/allhooks',
            element:<AllHooks/> 
          },
          {
               path:'/allnotes/allprojects',
            element:<AllProjects/> 
            
          },
          {
               path:'/allnotes/alltask',
            element:<AllTask/> 
            
          },
          {
               path:'/allnotes/conditionalrendering',
            element:<ConditionalRendering/> 
            
          },
          {
               path:'/allnotes/forms',
            element:<Forms/> 
          },
          {
               path:'/allnotes/fragments',
            element:<Fragments/> 
          },
          {
               path:'/allnotes/introduction',
            element:<Introduction/> 
          },
          {
               path:'/allnotes/prerequisites',
            element:<Prerequisites/> 
          },
          {
               path:'/allnotes/props',
            element:<Props/> 
          },
          {
               path:'/allnotes/routing',
            element:<Routing/> 
          }
        ]
      },
    ]
  }
]);

const App = () => {
  return <RouterProvider router={routes} />;
};

export default App;
