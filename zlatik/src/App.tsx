
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/layout.tsx';
import HomePage from './pages/HomePage.tsx';
import ContactPage from './pages/ContactPage.tsx';
import './App.css';
import NotFoundPage from './pages/NotFoundPage.tsx';

// 1. Define the route structure
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, 
    children: [
      {
        index: true, 
        element: <HomePage />,
      },
      {
        path: 'contact', 
        element: <ContactPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
 
]);

function App() {
  return (
      <RouterProvider router={router} />
  );
}

export default App;