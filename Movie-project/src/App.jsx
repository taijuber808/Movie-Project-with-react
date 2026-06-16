import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import Login from "./Pages/Login";
import Signup from "./Pages/Sign";
import Home from "./Pages/Home";
import Movies from "./Pages/Movie";
import Tvshow from "./Pages/Tvshow";
import Upcoming from "./Pages/Upcoming";

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
          <Route path="/tvshow" element={<Tvshow />} />
          <Route path="/upcoming" element={<Upcoming />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
