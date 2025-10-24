import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import logo from '../assets/images/logo-portfolio.png';
import navIcon1 from '../assets/images/nav-icon1.svg';
import navIcon2 from '../assets/images/nav-icon2.svg';
import navIcon3 from '../assets/images/nav-icon3.svg';
import { HashLink } from 'react-router-hash-link';
import { BrowserRouter as Router } from "react-router-dom";

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
    setIsMenuOpen(false);
  };

  const handleToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <Router>
      <Navbar
        expand="lg"
        className={`${scrolled ? "scrolled" : ""} ${isMenuOpen ? "menu-open" : ""}`}
        expanded={isMenuOpen}
      >
        <Container>
          <Navbar.Brand href="/">
            <img src={logo} alt="Logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" onClick={handleToggle}>
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>
          <Navbar.Collapse id="basic-navbar-nav" className="mobile-menu">
            <Nav>
              <Nav.Link
                href="#home"
                className={activeLink === 'home' ? 'active navbar-link' : 'navbar-link'}
                onClick={() => onUpdateActiveLink('home')}
              >
                Home
              </Nav.Link>
              <Nav.Link
                href="#skills"
                className={activeLink === 'skills' ? 'active navbar-link' : 'navbar-link'}
                onClick={() => onUpdateActiveLink('skills')}
              >
                Habilidades
              </Nav.Link>
              <Nav.Link
                href="#projects"
                className={activeLink === 'projects' ? 'active navbar-link' : 'navbar-link'}
                onClick={() => onUpdateActiveLink('projects')}
              >
                Projetos
              </Nav.Link>
            </Nav>
            <span className="navbar-text ms-auto">
              <div className="social-icon">
                <a href="https://www.linkedin.com/in/vinicius-mendonca1/" target="_blank" rel="noopener noreferrer" aria-label="Visitar meu perfil no LinkedIn">
                  <img src={navIcon1} alt="LinkedIn" />
                </a>
                <a href="https://github.com/VinceMendneck" target="_blank" rel="noopener noreferrer" aria-label="Visitar meu perfil no GitHub">
                  <img src={navIcon2} alt="GitHub" />
                </a>
                <a href="https://www.youtube.com/@MendoncaVini" target="_blank" rel="noopener noreferrer" aria-label="Visitar meu canal no YouTube">
                  <img src={navIcon3} alt="YouTube" />
                </a>
              </div>
              <HashLink
                to="#connect"
                onClick={() => setIsMenuOpen(false)}
              >
                <button className="vvd"><span>Vamos Conversar</span></button>
              </HashLink>
            </span>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </Router>
  );
};