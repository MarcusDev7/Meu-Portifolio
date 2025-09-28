import "./app.css";
import { ButtonNav } from "./components/ButtonNav/ButtonNav";
import { useState } from "react";
import Lottie from "lottie-react";
import circleAnimation from "./animations/circle.json";
import cellAnimation from "./animations/cell.json";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiSharp, SiHtml5, SiCss3, SiNodedotjs, SiReact, SiTypescript, SiDotnet, SiJavascript, SiOpenjdk } from "react-icons/si";
import { FaJava } from "react-icons/fa"

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <section id="page1">
        <div className="container">
          <div
            className={`hamburger-menu ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span><span></span>
          </div>
          <div className={`mobile-nav-items ${menuOpen ? "open" : ""}`}>
            <ButtonNav label="TECNOLOGIAS" targetId="page2" />
            <ButtonNav label="SOBRE MIM" targetId="page3" />
            <ButtonNav label="PROJETOS" targetId="page4" />
            <ButtonNav label="CONTATO" targetId="page5" />
         <div className="contact-links">
                <a
                  href="https://wa.me/5511912559257"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
                <a
                  href="https://github.com/MarcusDev7"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/marcus-vinicius-77b95b244/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin /> LinkedIn
                </a>
              </div>
          </div>
          <nav className="nav-fixed">
            <ButtonNav label="TECNOLOGIAS" targetId="page2" />
            <ButtonNav label="SOBRE MIM" targetId="page3" />
            <ButtonNav label="PROJETOS" targetId="page4" />
            <ButtonNav label="CONTATO" targetId="page5" />
            <h1 className="dev">DEVELOPER MARCUS VINICIUS</h1>
          </nav>
          <h1 className="dev2">MARCUS VINICIUS</h1>
          <div className="content-wrapper">
            <img className="side-image" src="public/me.jpg" alt="" />
            <div className="right-itens">
              <h1 className="hello">Olá, Recrutador!</h1>
              <div className="p-container">
                <p className="p">
                  Sou formado em Análise e Desenvolvimento de Sistemas e estou em busca de uma oportunidade como Desenvolvedor Júnior.  
                  Tenho ambição em aprender e praticar novas tecnologias, e estou pronto para contribuir em projetos desafiadores enquanto construo minha carreira na área de desenvolvimento.  
                  Este portfólio foi criado para me apresentar de forma clara e objetiva aos recrutadores, mostrando meus conhecimentos, habilidades, serviços e projetos.  
                  Sinta-se à vontade para conhecer meu trabalho e entrar em contato!
                </p>
                <p className="p01">
                  Desenvolvedor Júnior em ADS. <br />
                  Apaixonado por aprender e aplicar novas tecnologias. <br />
                  Portfólio com conhecimentos, habilidades e projetos. <br />
                  Aberto a oportunidades e contato. <br />
                </p>
              </div>
            </div>
          </div>
       </div>
      </section>
      <section id="page2">
        <h1 className="titlepage2">CONHECIMENTO EM:</h1>
        <div className="container2">
            <div className="bloco1">
              <div className="card-header">
                <SiSharp size={30} color="#d6d6d6ff" />
                <h1>Csharp - Básico</h1>
              </div>
              <p>Meu contato com Csharp surgiu quando fui indicado para uma vaga júnior em uma empresa que exigia essa tecnologia, o que me motivou a estudá-la e adquirir conhecimento fundamental para processos seletivos.</p>
            </div>

            <div className="bloco1">
              <div className="card-header">
                <SiHtml5 size={30} color="#E34F26" />
                <h1>HTML5 - Intermediário</h1>
              </div>
              <p>Foi a primeira tecnologia que aprendi, considerada porta de entrada para a maioria dos desenvolvedores. Construí uma boa base antes mesmo de iniciar o curso de Análise e Desenvolvimento de Sistemas.</p>
            </div>

            <div className="bloco1">
              <div className="card-header">
                <SiCss3 size={30} color="#1572B6" />
                <h1>CSS - Intermediário</h1>
              </div>
              <p>Junto ao HTML, aprendi CSS ao desenvolver meu primeiro site. Desde então, me identifiquei com o Front-end, área que se tornou minha preferência, embora também possua noções de Back-end.</p>
            </div>

            <div className="bloco1">
              <div className="card-header">
                <FaJava size={30} color="#f89820" />
                <h1>Java - Básico</h1>
              </div>
              <p>Foi a primeira linguagem de Back-end que estudei por conta própria. Apesar da complexidade inicial, me proporcionou sólidos aprendizados em lógica de programação, e planejo utilizá-la em projetos futuros.</p>
            </div>

            <div className="bloco1">
              <div className="card-header">
                <SiNodedotjs size={30} color="#339933" />
                <h1>Node - Básico</h1>
              </div>
              <p>É a tecnologia que venho aprofundando no momento. Pretendo me especializar por meio de projetos práticos, considerando a alta demanda atual do mercado de trabalho.</p>
            </div>

            <div className="bloco1">
              <div className="card-header">
                <SiReact size={30} color="#61DAFB" />
                <h1>React - Intermediário</h1>
              </div>
              <p>Com base prévia em HTML, tive boa adaptação ao React e desenvolvi projetos utilizando props, funções e constantes. Me considero em nível intermediário e sigo aperfeiçoando continuamente meus conhecimentos.</p>
            </div>

            <div className="bloco1">
              <div className="card-header">
                <SiTypescript size={30} color="#3178C6" />
                <h1>Typescript - Básico</h1>
              </div>
              <p>Integrei Typescript ao React em meus projetos, incluindo o desenvolvimento deste portfólio. Tenho uma boa base e sigo aprofundando meus estudos para explorar todo o potencial da linguagem.</p>
            </div>

            <div className="bloco1">
              <div className="card-header">
                <SiJavascript size={30} color="#F7DF1E" />
                <h1>Javascript - Básico</h1>
              </div>
              <p>Antes de evoluir para o Typescript, adquiri noções de Javascript, o que me ajudou a compreender o dinamismo da linguagem e as diferenças em relação à tipagem estática.</p>
            </div>

          </div>
      </section>
      <section id="page3">
        <div className="page3-wrapper">
          <div className="profile-container">
            <div className="animation-wrapper">
              <img className="me2" src="public/me2.jpg" alt="" />
              <Lottie animationData={circleAnimation} loop={true} className="circleAnimation" />
            </div>
            <div className="text-container">
              <div>
                <h1 className="name3">Marcus Vinicius</h1>
                <h1 className="name4">Ribeirão Pires - SP</h1>
              </div>
            </div>
          </div>
          <div className="sobre-mim">
            <h1 className="sobremim1">SOBRE MIM</h1>
            <p className="sobremim2">Tenho 22 anos, sou de Ribeirão Pires, São Paulo, formado em Análise e Desenvolvimento de Sistemas pela Faculdade das Américas (FAM). Possuo certificados em Liderança, Empreendedorismo, Pacote Office básico e Redes de Computadores. Sempre tive proximidade com computadores e Video-Games, o que despertou meu interesse pelo mundo da tecnologia. No meu dia a dia, gosto de praticar esportes como futebol, musculação e corrida, mantendo saúde e condicionamento físico em equilíbrio. Atualmente, dedico grande parte do meu tempo à programação e ao aprendizado contínuo, com o objetivo de conquistar uma oportunidade como Desenvolvedor Júnior, acreditando que a cada projeto e experiência estou mais próximo dessa meta. Sempre fui curioso e determinado em meus propósitos, além de possuir facilidade em comunicação, adaptação e trabalho em equipe, incluindo situações que exigiram liderança. Em experiências anteriores, mesmo como aprendiz, assumi responsabilidades para solucionar problemas, o que resultou na minha efetivação como Operador de E-commerce, função na qual adquiri sólida experiência em análise de relatórios, atendimento a clientes e até algumas práticas de TI. Como autônomo, desenvolvi artes digitais para divulgação de shows, restaurantes, social media e logotipos, além de possuir conhecimento em edição de vídeo. Sempre tive afinidade com softwares criativos, e talvez por isso me identifique tanto com o Front-end, mesmo tendo noções de Back-end, sem deixar de assumir minha preferência pela área visual e interativa do desenvolvimento. Estou aberto a oportunidades em modelo home office, híbrido ou presencial, com disponibilidade para início imediato.</p>
          </div>
        </div>
      </section>
      <section id="page4">
        <h1 className="title-page4">PROJETOS</h1>
            <div className="projects-container">
              <div className="project-card">
                <h2>CommandApp</h2>
                <p> Aplicativo desenvolvido com <strong>Node.js</strong>,{" "}
                  <strong>React</strong>, <strong>TypeScript</strong> e{" "}
                  <strong>Express</strong>. O projeto tem como objetivo gerenciar comandos de forma prática e eficiente.
                </p>
                <a href="https://github.com/MarcusDev7/CommandApp" target="_blank" rel="noreferrer" className="project-btn">
                  Ver no GitHub
                </a>
              </div>
              <div className="project-card reserved">
                <h2>Reservado</h2>
                <p>
                  Espaço reservado para projetos futuros em desenvolvimento.
                </p>
              </div>
              <div className="project-card reserved">
                <h2>Reservado</h2>
                <p>Espaço reservado para projetos futuros em desenvolvimento.</p>
              </div>
            </div>
            </section>
            <section id="page5">
            <h1 className="title-page5">Entre em Contato:</h1>
         
            <Lottie animationData={cellAnimation} loop={true} className="cellAnimation"/>

            <div className="contacts-container">

            <a href="mailto:marcusvinicius.18.19.02@gmail.com" className="contact-btn">Email</a>

            <a href="https://wa.me/5511912559257" target="_blank" rel="noreferrer" className="contact-btn"> WhatsApp </a>

            <a href="https://github.com/MarcusDev7" target="_blank" rel="noreferrer" className="contact-btn"> GitHub </a>

            <a href="https://www.linkedin.com/in/marcus-vinicius-77b95b244/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="contact-btn"> LinkedIn </a>
      </div>
      <footer>
              © 2025 Direitos Reservados | Marcus Vinicius Developer Junior.
      </footer>
      </section>
    </div>
  );
}

export default App;
