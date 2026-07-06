import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useContext } from "react";
import Navbar from "../navbar";
import  {ThemeContext}  from "./theme";

const Home = lazy(() => import("./home"));
const Contact = lazy(() => import("./contact"));
const Products = lazy(() => import("../first"));
const Hoteldetails = lazy(() => import("./hoteldetail"));

export default function Productrouting() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
      }}
    >
      <BrowserRouter>
        <Navbar />

        <Suspense fallback={<h2 style={{color:"red"}}>Loading...</h2>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/hotel/:id" element={<Hoteldetails />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
}