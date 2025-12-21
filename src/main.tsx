import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/home.tsx";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Welcome } from "./pages/welcome.tsx";
import { Capsule } from "./pages/capsule.tsx";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Welcome />} />
        <Route path="/home">
          <Route index element={<Home />} />
          <Route path=":id" element={<Capsule />} />
        </Route>
        <Route path="/about" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
