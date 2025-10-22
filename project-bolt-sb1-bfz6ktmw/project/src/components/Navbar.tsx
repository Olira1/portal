import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <BookOpen className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold">DevBootcamp Portal</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/admin"
              className="hover:text-blue-400 transition-colors"
            >
              Admin Dashboard
            </Link>
            <Link
              to="/student"
              className="hover:text-blue-400 transition-colors"
            >
              Student Dashboard
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
