import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./hero";
import Footer from "./footer";
import Home from "../pages/home";
import Destination from "../pages/destination";
import About from "../pages/about";
import Pages from "../pages/pages";
import Tours from "../pages/tours";
import Contact from "../pages/contact";
import News from "../pages/news";
import Destinationdetail from "../pages/destinationdetail";
import Toursdetail from "../pages/toursdetail";

export default function Router() {
  return (
    <BrowserRouter>
      <Hero />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/pages" element={<Pages />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/tours/toursdetail" element={<Toursdetail />} />
          <Route path="/destination" element={<Destination />} />
          <Route path="/destination/destinationdetail:New york" element={<Destinationdetail />} />
          <Route path="/destination/destinationdetail:London" element={<Destinationdetail />} />
          <Route path="/destination/destinationdetail:San Fancsico" element={<Destinationdetail />} />
          <Route path="/destination/destinationdetail:Paris" element={<Destinationdetail />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
