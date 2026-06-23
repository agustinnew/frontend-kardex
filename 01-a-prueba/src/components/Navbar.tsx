import React from "react";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  logo?: string;
  items: NavItem[];
}

const Navbar: React.FC<NavbarProps> = ({ logo = "Mi Proyecto", items }) => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#1f2937",
        color: "white",
      }}
    >
      <div
        style={{
          fontSize: "1.25rem",
          fontWeight: "bold",
        }}
      >
        {logo}
      </div>

      <ul
        style={{
          display: "flex",
          gap: "1.5rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              style={{
                color: "white",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;