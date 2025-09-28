import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Search from "./pages/Search";
import BookDetail from "./pages/BookDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Member from "./pages/Member";
import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <div className="p-4 bg-gray-200">
        <nav className="space-x-4">
          <Link to="/" className="text-blue-600">Home</Link>
          <Link to="/search" className="text-green-600">Search</Link>
          <Link to="/book/1" className="text-purple-600">Book Detail</Link>
          <Link to="/login" className="text-gray-600">Login</Link>
          <Link to="/register" className="text-gray-600">Register</Link>
          <Link to="/member" className="text-red-600">Member</Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Route bảo vệ */}
        <Route
          path="/member"
          element={
            <PrivateRoute>
              <Member />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
