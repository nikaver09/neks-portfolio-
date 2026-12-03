import { PillBase } from "./ui/3d-adaptive-navigation-bar";

const links = [
  { label: "About", id: "about", href: "#about" },
  { label: "Skills", id: "skills", href: "#skills" },
  { label: "Projects", id: "projects", href: "#projects" },
  { label: "Experience", id: "experience", href: "#experience" },
  { label: "Certificates", id: "certificates" },
  { label: "Contact", id: "contact", href: "#contact" },
];

export default function Navbar({ onNavigateToCertificates }) {
  return (
    <PillBase
      items={onNavigateToCertificates ? links : links.filter(({ id }) => id !== "certificates")}
      onAction={(id) => {
        if (id === "certificates") onNavigateToCertificates?.();
      }}
    />
  );
}
