import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/home.tsx";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { Patisserie } from "./pages/patisserie.tsx";
import { Dictionary } from "./pages/dictionary.tsx";
import { DictionaryItem } from "./pages/dictionary-item.tsx";
import { Notebook } from "./pages/notebook.tsx";

gsap.registerPlugin(ScrollSmoother);

// let smoother = ScrollSmoother.create({
//   smooth: 2,
//   effects: true,
//   normalizeScroll: true,
// });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/patisserie" element={<Patisserie />} />
        <Route path="/dictionary">
          <Route index element={<Dictionary />} />
          <Route path=":id" element={<DictionaryItem />} />
        </Route>
        <Route path="/notebook" element={<Notebook />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
