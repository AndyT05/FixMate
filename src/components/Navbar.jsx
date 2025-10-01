import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Button } from "@/components/ui/button";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { session, signInWithGitHub, signOut } = useAuth();

  return (
    <div className="fixed w-full bg-gray-700 text-gray-400 backdrop-blur-lg py-4 px-6 border-b border-gray-700">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-500">
          FixMate
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex  items-center ">
          <div className="flex gap-6">
            <Link to="/">Home</Link>
            <Link to="/create">Create</Link>
            <Link to="/communities">Communities</Link>
            <Link to="/communities/create">Create Community</Link>
          </div>

          <div className="ml-[200px]">
            {session?.user ? (
              <div className="flex items-center gap-4">
                {session.user.user_metadata.avatar_url && (
                  <div className="flex items-center">
                    <img
                      src={session.user.user_metadata.avatar_url}
                      alt="User Avatar"
                      className="w-8 h-8 rounded-full inline-block mr-2"
                    />
                    <span className="text-white ">
                      {" "}
                      {session.user.user_metadata.full_name}
                    </span>
                  </div>
                )}
                <Button onClick={signOut} variant="destructive" size="sm">
                  {" "}
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button onClick={signInWithGitHub} variant="secondary">
                {" "}
                Sign In With GitHub
              </Button>
            )}
          </div>
        </div>

        {/* Desktop Auth */}

        {/* Mobile Menu Toggle */}
        <div>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full right-0 p-4 border-t border-gray-700 md:hidden bg-gray-900 w-full">
            <div className="flex flex-col gap-6">
              <Link to="/">Home</Link>
              <Link to="/create">Create</Link>
              <Link to="/communities">Communities</Link>
              <Link to="/communities/create">Create Community</Link>
            </div>
          </div>
        )}

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="ml-4 px-3 py-1 rounded bg-gray-700 text-white"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
