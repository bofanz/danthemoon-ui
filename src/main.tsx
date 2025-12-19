import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/home.tsx";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Patisserie } from "./pages/patisserie.tsx";
import { Dictionary } from "./pages/dictionary.tsx";
import { Notebook } from "./pages/notebook.tsx";
import { ZoomedIn } from "./components/zoomed-in.tsx";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/patisserie">
          <Route index element={<Patisserie />} />
          <Route path=":id" element={<ZoomedIn />} />
        </Route>
        <Route path="/dictionary">
          <Route index element={<Dictionary />} />
          <Route path=":id" element={<ZoomedIn />} />
        </Route>
        <Route path="/notebook">
          <Route index element={<Notebook />} />
          <Route path=":id" element={<ZoomedIn />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
