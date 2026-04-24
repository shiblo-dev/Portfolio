import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import { ToastContainer } from "react-toastify";
import ContactMe from "./components/ContactMe";
import Blog from "./components/Blog";
import Projects from "./components/Projects";
import { Routes } from "react-router";
import { Route } from "react-router";
import Tranning from "./components/Tranning";
import NotFound from "./components/NotFound";
import Skill from "./components/Skill";
import { useGlobalContext } from "./components/ContextProvider";

function App() {
  const { isLoading } = useGlobalContext();

  if (isLoading) {
    return <Spinner fullScreen={false} />;
  }

  return (
    <>
      <div className="min-h-screen flex flex-col  ">
        <Header></Header>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home></Home>} />
            <Route path="/about" element={<About></About>} />
            <Route path="/contact" element={<ContactMe></ContactMe>} />
            <Route path="/blog" element={<Blog></Blog>} />
            <Route path="/projects" element={<Projects></Projects>} />
            <Route path="/tranning" element={<Tranning></Tranning>} />
            <Route path="/skills" element={<Skill></Skill>} />
            <Route path="/*" element={<NotFound></NotFound>} />
          </Routes>
        </main>

        <Footer></Footer>
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
