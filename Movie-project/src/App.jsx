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
import Serching from "./Pages/Serching";
import { useState } from "react";

function App() {
  const [search,setsearch] = useState("")
  return (
    <BrowserRouter>
    <Navbar search={search} setsearch={setsearch}/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
          <Route path="/tvshow" element={<Tvshow />} />
          <Route path="/upcoming" element={<Upcoming />} />
            <Route path="/searching" element={<Serching search={search} />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
