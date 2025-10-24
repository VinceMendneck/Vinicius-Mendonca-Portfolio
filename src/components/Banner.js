import { useState, useEffect } from "react";
import Container from "react-bootstrap/esm/Container";
import { ArrowRightCircle } from 'react-bootstrap-icons';
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import headerImg from '../assets/images/header-img.png';

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  // eslint-disable-next-line no-unused-vars
  const [index, setIndex] = useState(1);
  const toRotate = ["Dev Front-End", "Dev Full-Stack", "Designer Gráfico", "Ex Fuzileiro Naval"];
  const period = 2000;

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => { clearInterval(ticker) };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(60);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setIndex(prevIndex => prevIndex - 1);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setIndex(1);
      setDelta(100);
    } else {
      setIndex(prevIndex => prevIndex + 1);
    }
  };

  const scrollToConnect = () => {
    const connectSection = document.getElementById('connect');
    if (connectSection) {
      connectSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <span className="tagline">Bem-vindo ao meu Portfólio</span>
            <h1>{`Olá, eu sou o Vinicius!`}<br /><span className="wrap">{text}</span></h1>
            <p>
              Desenvolvedor Full-Stack com foco em Front-End, apaixonado por criar soluções inovadoras e eficientes. 
              Com experiência em diversas tecnologias, estou sempre em busca de novos desafios para aprimorar minhas 
              habilidades e contribuir para projetos impactantes.
            </p>
            <button onClick={scrollToConnect} className="vvd">
              <span>Vamos Conversar</span> <ArrowRightCircle size={25} />
            </button>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <img src={headerImg} alt="Header Img" />
          </Col>
        </Row>
      </Container>
    </section>
  );
};