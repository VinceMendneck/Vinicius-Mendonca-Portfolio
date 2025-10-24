import meter1 from "../assets/images/react-logo.png";
import meter2 from "../assets/images/Vite.js.png";
import meter3 from "../assets/images/JavaScript-logo.png";
import meter4 from "../assets/images/TypeScript-logo.png";
import meter5 from "../assets/images/HTML.png";
import meter6 from "../assets/images/CSS.png";
import meter7 from "../assets/images/photoshop-logo.png";
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import colorSharp from "../assets/images/color-sharp.png"

export const Skills = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  return (
    <section className="skill" id="skills">
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <div className="skill-bx wow zoomIn">
                        <h2>Habilidades</h2>
                        <p>Minhas Ferramentas Favoritas Para Que a Sua Idéia se Torne Realidade.<br></br>Mais abaixo você irá encontrar alguns de meus projetos.</p>
                        <Carousel responsive={responsive} infinite={true} className="owl-carousel owl-theme skill-slider">
                            <div className="item">
                                <img src={meter1} alt="React" />
                                <h5>React</h5>
                            </div>
                            <div className="item">
                                <img src={meter2} alt="Vite" />
                                <h5>Vite</h5>
                            </div>
                            <div className="item">
                                <img src={meter3} alt="JavaScript" />
                                <h5>JavaScript</h5>
                            </div>
                            <div className="item">
                                <img src={meter4} alt="TypeScript" />
                                <h5>TypeScript</h5>
                            </div>
                            <div className="item">
                                <img src={meter5} alt="HTML" />
                                <h5>HTML</h5>
                            </div>
                            <div className="item">
                                <img src={meter6} alt="CSS" />
                                <h5>CSS</h5>
                            </div>
                            <div className="item">
                                <img src={meter7} alt="Photoshop" />
                                <h5>Photoshop</h5>
                            </div>                                                                                   
                        </Carousel>
                    </div>
                </div>
            </div>
        </div>
        <img className="background-image-left" src={colorSharp} alt="Fundo" />
    </section>
  )
}