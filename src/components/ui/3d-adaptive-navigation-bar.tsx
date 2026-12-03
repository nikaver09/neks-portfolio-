import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./3d-adaptive-navigation-bar.css";

interface NavItem {
  id: string;
  label: string;
  href?: string;
}

interface PillBaseProps {
  items: NavItem[];
  onAction?: (id: string) => void;
}

export function PillBase({ items, onAction }: PillBaseProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();
  const reducedMotion = useReducedMotion();

  function cancelClose() {
    if (closeTimeout.current !== null) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  }

  function closeMenu(restoreFocus = false) {
    cancelClose();
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
    setExpanded(false);
  }

  useEffect(() => () => {
    if (closeTimeout.current !== null) clearTimeout(closeTimeout.current);
  }, []);

  useEffect(() => {
    if (!expanded) return;

    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setExpanded(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        triggerRef.current?.focus({ preventScroll: true });
        setExpanded(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [expanded]);

  useEffect(() => {
    const sectionIds = ["hero", ...items.filter(({ href }) => href?.startsWith("#")).map(({ id }) => id)];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length) setActiveSection(visible[0].target.id);
    }, { rootMargin: "-15% 0px -60% 0px", threshold: 0 });

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [items]);

  function handleSelect(item: NavItem, event: MouseEvent<HTMLElement>) {
    if (item.href?.startsWith("#")) {
      // Preserve normal browser behavior for modified link clicks.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const section = document.getElementById(item.href.slice(1));
      if (!section) return;
      event.preventDefault();
      section.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
    } else {
      onAction?.(item.id);
    }
    setActiveSection(item.id);
    closeMenu(true);
  }

  return (
    <nav
      ref={navRef}
      className={`pill-nav${expanded ? " pill-nav--expanded" : ""}`}
      aria-label="Main navigation"
      onPointerEnter={(event) => {
        cancelClose();
        if (event.pointerType === "mouse") setExpanded(true);
      }}
      onPointerLeave={() => {
        cancelClose();
        closeTimeout.current = setTimeout(() => {
          if (!navRef.current?.contains(document.activeElement)) setExpanded(false);
        }, 450);
      }}
      onFocusCapture={cancelClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeMenu();
      }}
    >
      <span className="pill-nav__gloss" aria-hidden="true" />
      <button
        ref={triggerRef}
        type="button"
        className="pill-nav__toggle"
        aria-label={expanded ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={expanded}
        aria-controls={menuId}
        onClick={() => {
          cancelClose();
          setExpanded((previous) => !previous);
        }}
      >
        <span className="pill-nav__line" aria-hidden="true" />
      </button>

      <motion.div
        id={menuId}
        className="pill-nav__menu"
        inert={!expanded}
        aria-hidden={!expanded}
        initial={false}
        animate={expanded ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, transition: { duration: 0.1 } },
          visible: { opacity: 1, transition: { delayChildren: reducedMotion ? 0 : 0.1, staggerChildren: reducedMotion ? 0 : 0.035 } },
        }}
      >
        {items.map((item) => {
          const active = activeSection === item.id;
          const content = <>{item.label}<span className="pill-nav__indicator" aria-hidden="true" /></>;
          const props = {
            className: `pill-nav__item${active ? " pill-nav__item--active" : ""}`,
            "aria-current": active ? "location" as const : undefined,
            variants: {
              hidden: { opacity: 0, y: reducedMotion ? 0 : 5 },
              visible: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.2 } },
            },
          };

          return item.href ? (
            <motion.a key={item.id} href={item.href} {...props} onClick={(event) => handleSelect(item, event)}>
              {content}
            </motion.a>
          ) : (
            <motion.button key={item.id} type="button" {...props} onClick={(event) => handleSelect(item, event)}>
              {content}
            </motion.button>
          );
        })}
      </motion.div>
    </nav>
  );
}
