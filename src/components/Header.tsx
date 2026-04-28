import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Crown, Book, Film, Library } from "lucide-react";

const Header: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Crown },
    { path: "/quiz", label: "Quiz", icon: Book },
    { path: "/storyline", label: "Storyline", icon: Film },
    { path: "/sources", label: "Sources", icon: Library },
  ];

  return (
    <header className="glass-morphism sticky top-0 z-50 shadow-lg">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-royal-saffron to-temple-gold rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gradient">
                Aryavarta
              </span>
              <span className="text-xs text-text-dark/60">
                Journey Through History
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-1 sm:space-x-2">
            {navItems.map(({ path, label, icon: Icon }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-lg font-medium
                    transition-all duration-300 transform hover:scale-105
                    ${
                      isActive
                        ? "bg-gradient-to-r from-royal-saffron to-temple-gold text-white shadow-lg"
                        : "text-text-dark hover:bg-sandalwood/20"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
