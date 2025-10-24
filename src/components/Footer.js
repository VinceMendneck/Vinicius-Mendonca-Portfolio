import { Container, Row, Col } from "react-bootstrap";
import logo from "../assets/images/logo-portfolio.png";
import navIcon1 from "../assets/images/nav-icon1.svg";
import navIcon2 from "../assets/images/nav-icon2.svg";
import navIcon3 from "../assets/images/nav-icon3.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center justify-content-center">
          <Col xs={12} sm={6} className="d-flex justify-content-center justify-content-sm-start mb-3 mb-sm-0">
            <img src={logo} alt="Logo" />
          </Col>
          <Col xs={12} sm={6} className="d-flex flex-column align-items-center align-items-sm-end">
            <div className="social-container">
              <div className="social-icon">
                <a href="https://www.linkedin.com/in/vinicius-mendonca1/"><img src={navIcon1} alt="Linkedin" /></a>
                <a href="https://github.com/VinceMendneck"><img src={navIcon2} alt="Github" /></a>
                <a href="https://www.youtube.com/@MendoncaVini"><img src={navIcon3} alt="Youtube" /></a>
              </div>
              <p>Todos os direitos reservados</p>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}