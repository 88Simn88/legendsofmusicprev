import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Cards from "./pages/Cards";
import Home from "./pages/Home"
import { Routes, Route } from "react-router-dom"

const App = () => {



  return (

    <>
    <Navbar />

    <Routes>
    <Route exact path="/" element={<Home />}/>
    <Route exact path="/cards" element={<Cards />} />

    </Routes>

    <Footer />
    </>
  );
}

export default App