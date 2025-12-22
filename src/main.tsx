import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Capsules from "./pages/capsules.tsx";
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
        <Route path="/capsules">
          <Route index element={<Capsules />} />
          <Route path=":id" element={<Capsule />} />
        </Route>
        <Route path="/about" element={<Capsules />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
