import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './layout/RootLayout';
import { Cart } from './pages/Cart';
import { Product } from './pages/Product';
import ErrorPage from './pages/Error';
import { CartProvider } from './cart/CartContext';
import AdminLayout from './layout/AdminLayout';
import { LayoutDashboard } from 'lucide-react';
import { CreateProduct } from './components/CreateProduct';

// Import your page components

// 1. Create the router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />, // This acts as a wrapper (Navbar, Sidebar)
    errorElement: <ErrorPage />, // Shown when a route doesn't exist
    children: [
      {
        index: true, // This is the default child for "/"
        element: <Product />
      },
      {
        path: "cart",
        element: <Cart />
      },
      {
        path: "/test", // Dynamic route parameter
        element: <div className="h-20 w-20 bg-red-500 border-4 border-black text-white p-4">
          TEST
        </div>,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [{
      path: "create",
      element: <CreateProduct/>
    },
    {
      path: "inventory",
      element: <div> inventory management</div>
    },
    {
      path: "customers",
      element: <div> customer management</div>
    }
    ]

  }]);

// 2. Provide the router to your app
export const App = () => {
  return (<CartProvider>
    <RouterProvider router={router} />;
  </CartProvider>)
};