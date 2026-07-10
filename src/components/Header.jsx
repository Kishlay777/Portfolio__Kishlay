import { NavLink, Link } from "react-router-dom";
import robot from "../assets/robot.png";

function Header() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "white" : "#9ca3af",
    textDecoration: isActive ? "underline" : "none",
    textUnderlineOffset: "8px",
    fontSize: "20px",
  });

  return (
    <nav
      style={{
        background: "#000000",
        padding: "25px 40px",
        borderBottom: "1px solid #111",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          // justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap : "2px",
        }}
      >
        {/* Robot Logo */}
        <img
          src={robot}
          alt="Robot Logo"
          style={{
            width: "50px",
            height: "50px",
            objectFit: "cover",
            cursor: "pointer",
          }}
        />
        <Link to="/"
        style={{
          marginRight: "auto",
          color: "white",
          fontSize: "24px",
          fontWeight: "bold",
        }}>
          Portfolio
        </Link>

        {/* Navigation Links */}
        <div
          style={{
            display: "flex",
            gap: "50px",
            flexWrap: "wrap",
          }}
        >
          <NavLink to="/" style={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/projects" style={linkStyle}>
            Projects
          </NavLink>

          <NavLink to="/about" style={linkStyle}>
            About
          </NavLink>

          <NavLink to="/education" style={linkStyle}>
            Education
          </NavLink>

          <NavLink to="/certificates" style={linkStyle}>
            Certificates
          </NavLink>

          <NavLink to="/contact" style={linkStyle}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Header;