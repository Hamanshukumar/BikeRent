import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Menu,
  X,
  Bike,
  User,
  LogOut,
  Settings,
  ChevronDown,
  Calendar,
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsProfileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <Bike className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-black">RideOn</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/bikes"
              className="text-gray-700 hover:text-black font-medium transition-colors"
            >
              Browse Bikes
            </Link>
            {isAuthenticated && (
              <Link
                to="/my-bookings"
                className="text-gray-700 hover:text-black font-medium transition-colors"
              >
                My Bookings
              </Link>
            )}
            {isAdmin && (
              <div className="relative group">
                <button className="flex items-center gap-1 text-gray-700 hover:text-black font-medium transition-colors">
                  Admin
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/admin/bookings"
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black first:rounded-t-xl"
                  >
                    Manage Bookings
                  </Link>
                  <Link
                    to="/admin/bikes"
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black"
                  >
                    Manage Bikes
                  </Link>
                  <Link
                    to="/admin/maintenance"
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black"
                  >
                    Maintenance
                  </Link>
                  <Link
                    to="/admin/damage-reports"
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black last:rounded-b-xl"
                  >
                    Damage Reports
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Auth Buttons / Profile */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="font-medium text-gray-800">
                    {user?.name?.split(" ")[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {isProfileOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 animate-fade-in">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-medium text-gray-900">{user?.name}</p>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                    {isAdmin && (
                      <>
                        <Link
                          to="/admin/bookings"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black"
                        >
                          <Calendar className="w-4 h-4" />
                          Manage Bookings
                        </Link>
                        <Link
                          to="/admin/bikes"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-black"
                        >
                          <Settings className="w-4 h-4" />
                          Admin Dashboard
                        </Link>
                      </>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-b-xl"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-700 font-medium hover:text-black transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/bikes"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium"
            >
              Browse Bikes
            </Link>
            {isAuthenticated && (
              <Link
                to="/my-bookings"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium"
              >
                My Bookings
              </Link>
            )}
            {isAdmin && (
              <>
                <Link
                  to="/admin/bookings"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Manage Bookings
                </Link>
                <Link
                  to="/admin/bikes"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Manage Bikes
                </Link>
                <Link
                  to="/admin/maintenance"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Maintenance
                </Link>
              </>
            )}
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium"
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 font-medium"
                >
                  Log out
                </button>
              </>
            ) : (
              <div className="pt-3 space-y-3 border-t border-gray-100">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-gray-50 font-medium text-center"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 bg-black text-white rounded-lg font-medium text-center"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
