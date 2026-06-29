import React, { useState } from "react";
import "./Navbar.css";
import { ChevronDown, LineStyle, Clock, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
// import { useState } from "react";
import logoDark from "../assets/img/logo-dark.png";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  return (
    <>
      <div className="Container">
        <div className="topbar">
          <div className="topbar-close">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <MapPin size={14} color="#e8a020" fill="#e8a020" /> 10 Dalse HOUSE
            </span>

            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Phone size={14} color="#e8a020" fill="#e8a020" /> 0802354567
            </span>
          </div>

          <div className="topbar-close">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Clock size={14} color="#e8a020" fill="#e8a020" /> Monday-Friday
            </span>
          </div>
        </div>
      </div>

      <div>
        <nav className="navbar">
          <Link to="/">
            <img src={logoDark} alt="Logo" />
          </Link>

          <ul className="nav-links">
            <li
              onMouseEnter={() => setOpenMenu("home")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <span>
                Home
                <ChevronDown size={14} />
              </span>
              {openMenu == "home" && (
                <ul className="dropdown">
                  <li>
                    <Link to="/">Home1</Link>
                  </li>
                  <li>
                    <Link to="/home2">Home2</Link>
                  </li>
                </ul>
              )}
            </li>

            <li
              onMouseEnter={() => setOpenMenu("Pages")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <span>
                pages
                <ChevronDown size={14} />
              </span>
              {openMenu == "Pages" && (
                <ul className="dropdown">
                  <li>
                    <Link to="/services">Services</Link>
                  </li>
                  <li>
                    <Link to="/about">About</Link>
                  </li>
                  <li>
                    <Link to="/alumni">Alumni</Link>
                  </li>
                </ul>
              )}
            </li>
            <li
              onMouseEnter={() => setOpenMenu("News")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <span>
                News
                <ChevronDown size={14} />
              </span>
              {openMenu == "News" && (
                <ul className="dropdown">
                  <li>
                    <Link to="/news1">News1</Link>
                  </li>
                  <li>
                    <Link to="/news2">News2</Link>
                  </li>
                </ul>
              )}
            </li>
            <li
              onMouseEnter={() => setOpenMenu("Element")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <span>
                Element
                <ChevronDown size={14} />
              </span>
              {openMenu == "Element" && (
                <ul className="dropdown">
                  <li>
                    <Link to="/typography">Typography</Link>
                  </li>
                  <li>
                    <Link to="/bullet">Bullet</Link>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <span>
                <Link to="/contact">Contact</Link>
              </span>
            </li>
            <li
              onMouseEnter={() => setOpenMenu("docs")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <span>
                Docs
                <ChevronDown size={14} />
              </span>
              {openMenu == "docs" && (
                <ul className="dropdown">
                  <li>
                    <Link to="/docs/get-started">Get Started</Link>
                  </li>
                  <li>
                    <Link to="/docs/component">Component</Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>
          <Link className="purchase-btn" to={"/purchase"}>
            Purchase
          </Link>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
