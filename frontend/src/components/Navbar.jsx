import React, { useEffect, useState } from "react";
import { navbarStyles } from "../assets/dummyStyles";
import { Clock , BaggageClaim } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Watches", href: "/watches" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState(location.pathname || "/");
  const { totalItems } = useCart();
  const [loggedIn, setLoggedIn] = useState(() => {
    try {
      return (
        localStorage.getItem("isLoggedIn") === "true" ||
        !!localStorage.getItem("authToken")
      );
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    setActive(location.pathname || "/");
  }, [location]);

  const handleNavClick = (href) => {
    setActive(href);
    setOpen(false);
  };
  return (
    <header className={navbarStyles.header}>
      <nav className={navbarStyles.nav} role="navigation ">
        <div className={navbarStyles.container}>
          {/* BRAND LOGO */}
          <div className={navbarStyles.brandContainer}>
            <div className={navbarStyles.logoContainer}>
              <Clock className={navbarStyles.logoIcon} />
            </div>
            <Link
              to="/"
              onChange={() => handleNavClick("/")}
              className={navbarStyles.logoLink}
            >
              <span
                style={navbarStyles.logoTextStyle}
                className={navbarStyles.logoText}
              >
                ChronoZent
              </span>
            </Link>
          </div>
          {/* Desktop Navigation  */}
          <div className={navbarStyles.desktopNav}>
            {navItems.map((item) => {
              const isActive = active == item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`${navbarStyles.navItemBase} ${
                    isActive
                      ? navbarStyles.navItemActive
                      : navbarStyles.navItemInactive
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`${navbarStyles.activeIndicator} ${
                      isActive
                        ? navbarStyles.activeIndicatorVisible
                        : navbarStyles.activeIndicatorHidden
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>
          {/* Right side  */}
          <div className={navbarStyles.rightActions}>
            <Link to="/cart" className={navbarStyles.cartLink}>
              <BaggageClaim className={navbarStyles.cartIcon}></BaggageClaim>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
