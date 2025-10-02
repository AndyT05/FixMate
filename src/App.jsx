import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import CreatePostPage from "./pages/CreatePostPage";
import { ThemeProvider } from "@/components/theme-provider";
import PostPage from "./pages/PostPage";

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="bg-white min-h-screen dark:bg-gray-900 transition-colors">
        <Navbar />
        <div className="container mx-auto py-4 ">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreatePostPage />} />
            <Route path="/post/:id" element={<PostPage />} />
          </Routes>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
