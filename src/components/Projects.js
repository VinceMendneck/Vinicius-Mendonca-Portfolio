import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg2 from "../assets/images/project-img2.png";
import projImg3 from "../assets/images/project-img3.png";
import projImg6 from "../assets/images/project-img6.png";
import projImg7 from "../assets/images/project-img7.png";
import projImg8 from "../assets/images/project-img8.png";
import projImg9 from "../assets/images/project-img9.png";
import projImg10 from "../assets/images/project-img10.png";
import projImg11 from "../assets/images/project-img11.png";
import projImg12 from "../assets/images/project-img12.png";
import colorSharp2 from "../assets/images/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {
  const projects1 = [
    {
      title: "Hero Section",
      description: "Arte feita no Photoshop",
      imgUrl: projImg2,
      link: "https://site-sincity.vercel.app/"
    },
    {
      title: "Tabs Section",
      description: "Diferentes abas para organizar o conteúdo",
      imgUrl: projImg3,
      link: "https://site-sincity.vercel.app/"
    },
    {
      title: "Information Section",
      description: "Seção de informações adicionais com accordions interativos",
      imgUrl: projImg6,
      link: "https://site-sincity.vercel.app/"
    },
  ];
  const projects2 = [
    {
      title: "Carrossel de Imagens",
      description: "Implementação de um slider para exibir imagens",
      imgUrl: projImg7,
      link: "https://site-bricker.vercel.app/"
    },
    {
      title: "Tabs Section",
      description: "Diferentes abas para organizar o conteúdo",
      imgUrl: projImg8,
      link: "https://site-bricker.vercel.app/"
    },
    {
      title: "Formulário de Contato",
      description: "Formulário com preenchimento automático ao clicar nos imóveis",
      imgUrl: projImg9,
      link: "https://site-bricker.vercel.app/"
    },
  ];
  const projects3 = [
    {
      title: "Agenda com Labels",
      description: "Labels personalizáveis para organizar seus contatos",
      imgUrl: projImg10,
      link: "https://agenda-com-react.vercel.app/"
    },
    {
      title: "Adição de Contatos",
      description: "Formulário intuitivo para adicionar novos contatos",
      imgUrl: projImg11,
      link: "https://agenda-com-react.vercel.app/"
    },
    {
      title: "Modo de Edição",
      description: "Funcionalidade de edição que permite atualizar os detalhes dos contatos",
      imgUrl: projImg12,
      link: "https://agenda-com-react.vercel.app/"
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                <h2>Meus Projetos</h2>
                <p>Explore minha paixão por desenvolvimento Front-End através de projetos práticos que combinam criatividade e técnica.</p>
                <Tab.Container id="projects-tabs" defaultActiveKey="first">
                  <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                    <Nav.Item>
                      <Nav.Link eventKey="first">Sin City</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">Imobiliária Bricker</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">Agenda de Contatos</Nav.Link>
                    </Nav.Item>
                  </Nav>
                  <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                    <Tab.Pane eventKey="first">
                      <p className="tab-pane-text">Criação de uma landing page moderna e envolvente, com um hero section dinâmico e um header interativo, projetada para captar a atenção do usuário e transmitir uma identidade visual impactante.</p>
                      <Row>
                        {
                          projects1.map((project, index) => {
                            return (
                              <ProjectCard
                                key={index}
                                {...project}
                              />
                            )
                          })
                        }
                      </Row>
                    </Tab.Pane>
                    <Tab.Pane eventKey="second">
                      <p className="tab-pane-text">Projeção e desenvolvimento de uma landing page sofisticada para uma imobiliária, com foco em usabilidade e interatividade, oferecendo uma experiência intuitiva e funcional para os usuários.</p>
                      <Row>
                        {
                          projects2.map((project, index) => {
                            return (
                              <ProjectCard
                                key={index}
                                {...project}
                              />
                            )
                          })
                        }
                      </Row>
                    </Tab.Pane>
                    <Tab.Pane eventKey="third">
                      <p className="tab-pane-text">Desenvolvimento de uma aplicação web dinâmica e interativa para gerenciamento de contatos, permitindo aos usuários adicionar, remover, editar e categorizar contatos com etiquetas personalizadas, promovendo uma experiência de uso fluida e organizada.</p>
                      <Row>
                        {
                          projects3.map((project, index) => {
                            return (
                              <ProjectCard
                                key={index}
                                {...project}
                              />
                            )
                          })
                        }
                      </Row>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" alt="Gradiente" src={colorSharp2}></img>
    </section>
  )
}