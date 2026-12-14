"use client";
import { useEffect } from "react";

// Scroll par sections ko halka sa fade/slide kar ke dikhata hai.
// Aik hi IntersectionObserver poore page ke liye (halka aur tez).
export default function ScrollReveal() {
  useEffect(() => {
    window.__qudraReveal = true;
    const els = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

// <head> mein chhota script: animation sirf tab jab JS chal raha ho.
// Agar kisi wajah se JS load na ho to 3.5s baad sab kuch khud nazar aa jata hai.
export const revealBootScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__qudraReveal)d.classList.remove('js')},3500)})();`;
