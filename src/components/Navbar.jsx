import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import TextRoll from "./ui/text-roll";

const links = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Certificates", id: "certificates", isCertificates: true },
  { label: "Contact", id: "contact" },
];

export default function Navbar({ onNavigateToCertificates }) {
  const [open, setOpen] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scrollTo = useCallback((id) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 200);
  }, []);

  return (
    <>
      {/* --- 3D Animated Hamburger Toggle Button (Top-Left) --- */}
      <motion.button
        type="button"
        initial={false}
        animate={open ? "open" : "closed"}
        whileHover="hover"
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((prev) => !prev)}
        className="fixed top-8 left-8 z-[100] w-14 h-14 sm:w-16 sm:h-16 flex flex-col items-center justify-center bg-transparent rounded-2xl group focus:outline-none cursor-pointer"
        style={{ perspective: "1000px" }}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {/* Subtle 3D Depth Layer */}
        <motion.div
          variants={{
            hover: open ? { scale: 1.05 } : { rotateY: 20, rotateX: -10, x: 3, y: -1 },
            closed: { rotateY: 0, rotateX: 0, x: 0, y: 0, scale: 1 },
            open: { rotateY: 0, rotateX: 0, x: 0, y: 0, scale: 1 },
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative flex flex-col items-center justify-center gap-1.5 pointer-events-none"
        >
          {/* Top Line */}
          <motion.span
            variants={{
              closed: { rotate: 0, y: 0 },
              open: { rotate: 45, y: 8 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-8 h-0.5 bg-foreground block rounded-full"
          />
          {/* Middle Line */}
          <motion.span
            variants={{
              closed: { opacity: 1, scaleX: 1 },
              open: { opacity: 0, scaleX: 0 },
            }}
            transition={{ duration: 0.18 }}
            className="w-8 h-0.5 bg-foreground block rounded-full"
          />
          {/* Bottom Line */}
          <motion.span
            variants={{
              closed: { rotate: 0, y: 0 },
              open: { rotate: -45, y: -8 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-8 h-0.5 bg-foreground block rounded-full"
          />
        </motion.div>
      </motion.button>

      {/* --- Full-Screen Animated Navigation Overlay --- */}
      <div
        className={`nav-overlay ${open ? "active" : ""}`}
        data-lenis-prevent
        aria-hidden={!open}
      >
        <div className="relative flex flex-col items-center justify-center min-h-screen px-6 py-20 sm:py-24">
          {/* Subtle Ambient Background Glows */}
          <div
            className="pointer-events-none absolute w-[400px] h-[400px] rounded-full opacity-10 blur-[80px]"
            style={{
              background: "radial-gradient(circle, rgb(var(--accent-rgb) / 0.15) 0%, transparent 70%)",
              transform: "translateZ(0)",
              willChange: "transform",
            }}
          />

          <ul className="relative z-10 flex flex-col items-center justify-center gap-2 sm:gap-2.5 md:gap-3 text-center my-auto">
            {links.map(({ label, id, isCertificates }, index) => {
              if (isCertificates && !onNavigateToCertificates) return null;

              return (
                <motion.li
                  key={id}
                  initial={false}
                  animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                  transition={{
                    delay: open ? 0.08 + index * 0.05 : 0,
                    duration: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex cursor-pointer flex-col items-center overflow-visible"
                >
                  <motion.button
                    type="button"
                    initial="initial"
                    whileHover="hovered"
                    onClick={() => {
                      if (isCertificates) {
                        setOpen(false);
                        onNavigateToCertificates?.();
                      } else {
                        scrollTo(id);
                      }
                    }}
                    className="relative flex items-center justify-center focus:outline-none cursor-pointer group py-1"
                    aria-label={`Navigate to ${label}`}
                  >
                    <div className="relative flex items-start">
                      <TextRoll
                        center
                        className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[0.85] font-extrabold tracking-[-0.03em] uppercase !text-foreground transition-colors"
                      >
                        {label}
                      </TextRoll>
                    </div>
                  </motion.button>
                </motion.li>
              );
            })}

            <motion.li
              initial={false}
              animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{
                delay: open ? 0.08 + links.length * 0.05 : 0,
                duration: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 sm:mt-5"
            >
              <motion.button
                type="button"
                initial="initial"
                whileHover="hovered"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center justify-center border-2 border-accent text-background bg-accent font-heading font-bold text-xs sm:text-sm px-7 sm:px-9 py-2.5 sm:py-3 rounded-full uppercase tracking-widest hover:bg-accent/90 transition-all duration-300 hover:scale-105 shadow-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background cursor-pointer group"
              >
                <TextRoll
                  center
                  className="font-heading font-bold text-xs sm:text-sm tracking-widest uppercase !text-background"
                >
                  HIRE ME
                </TextRoll>
              </motion.button>
            </motion.li>
          </ul>
        </div>
      </div>
    </>
  );
}
