import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-4 border-kisan-green-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="relative">
              <Leaf className="w-8 h-8 text-kisan-green-600 fill-kisan-green-600" />
              <div className="absolute w-2 h-2 bg-kisan-orange-500 rounded-full bottom-1 right-0"></div>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold text-kisan-green-700">Kisan</span>
              <span className="text-2xl font-light text-kisan-orange-500">Update</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/schemes">Yojana</NavLink>
            <NavLink to="/mandi-rates">Mandi Bhav</NavLink>
            <NavLink to="/crop-guide">Fasal Seva</NavLink>
            <NavLink to="/services">Services</NavLink>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <button
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 bg-kisan-orange-500 text-white rounded-lg hover:bg-kisan-orange-600 transition"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-kisan-green-600 border-2 border-kisan-green-600 rounded-lg hover:bg-kisan-green-50 transition"
                >
                  Login
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-gray-600">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t-2 border-gray-100">
            <div className="flex flex-col space-y-2">
              <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
              <MobileNavLink to="/schemes" onClick={() => setIsOpen(false)}>Yojana</MobileNavLink>
              <MobileNavLink to="/mandi-rates" onClick={() => setIsOpen(false)}>Mandi Bhav</MobileNavLink>
              <MobileNavLink to="/crop-guide" onClick={() => setIsOpen(false)}>Fasal Seva</MobileNavLink>
              <MobileNavLink to="/services" onClick={() => setIsOpen(false)}>Services</MobileNavLink>
              {!isLoggedIn && (
                <Link
                  to="/login"
                  className="block w-full text-center px-4 py-2 bg-kisan-green-600 text-white rounded-lg hover:bg-kisan-green-700"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="px-3 py-2 text-gray-700 font-medium hover:text-kisan-green-600 transition border-b-3 border-transparent hover:border-kisan-green-600"
  >
    {children}
  </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block px-4 py-2 text-gray-700 hover:bg-kisan-green-100 rounded transition"
  >
    {children}
  </Link>
);

export default Navbar;
