import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import CreatePostPage from "./pages/CreatePostPage";
const App = () => {
  return (
    <div className=" min-h-screen bg-gray-900 ">
      <Navbar />
      <div className="container mx-auto py-4 text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePostPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
