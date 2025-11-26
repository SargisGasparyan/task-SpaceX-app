import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "@/components/Home";
import Past from "@/components/Past";
import NotFound from "@/components/NotFound";

function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-white text-xl font-bold">
              SpaceX Launches
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md transition-colors ${
                isActive("/")
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Upcoming
            </Link>
            <Link
              to="/past"
              className={`px-4 py-2 rounded-md transition-colors ${
                isActive("/past")
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Past
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gray-50 max-w-7xl mx-auto p-8">
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/past" element={<Past />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
