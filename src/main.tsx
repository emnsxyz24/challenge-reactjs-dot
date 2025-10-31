import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from './App.tsx';
import { AuthPage } from './pages/auth.tsx';


const router = createBrowserRouter([
  {
    path: "/",
    element:<App />,
  },
  {
    path: "/auth",
    element: (
        <AuthPage />
    ),
  }
]);

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router} />
)
