import { Link, Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 p-4 sticky top-0 z-50">
        {/* Increased max-width to 7xl to match the professional product grid */}
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
          <h1 className="text-2xl font-black tracking-tighter text-gray-900">
            MY<span className="text-indigo-600">STORE</span>
          </h1>
          <div className="space-x-8">
            <Link to="/" className="text-sm font-bold text-gray-700 hover:text-indigo-600 transition-colors">Products</Link>
            <Link to="/cart" className="text-sm font-bold text-gray-700 hover:text-indigo-600 transition-colors">Cart</Link>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      {/* REMOVED: items-center and justify-center so the grid can spread out */}
      <main className="flex-grow">
        {/* Changed max-width to 7xl and removed the inner white box p-8 
            to allow the Product cards to sit directly on the gray background */}
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      <footer className="py-10 border-t border-gray-200 bg-white text-center text-gray-500 text-xs">
        © 2025 Premium React Store. Built with Passion.
      </footer>
    </div>
  );
};

export default RootLayout;