import "./app.css";
import { ButtonNav } from "./components/ButtonNav/ButtonNav";
import Lottie from "lottie-react";
import reactAnimation from "./animations/react.json";
import typescriptAnimation from "./animations/typescript.json";
import cssAnimation from "./animations/css.json";
import officeAnimation from "./animations/office.json";

function App() {
  return (
    <div>
      

      <section id="page1">
        <nav className="nav-fixed">
        <ButtonNav label="TECNOLOGIAS" targetId="page2" />
        <ButtonNav label="SOBRE MIM" targetId="page3" />
        <ButtonNav label="PROJETOS" targetId="page4" />
        <ButtonNav label="CONTATO" targetId="page5" />
        </nav>
        <h1 className="dev">DEVELOPER MARCUS VINICIUS</h1>
        <img className="me" src="public/me.jpg" alt="" />
        <h1 className="hello">Olá Recrutador!</h1> 
        <div className="p">
        <p>Sou formado em Análise e Desenvolvimento de Sistemas, estou em busca de uma </p> 
        <p>oportunidade como Desenvolvedor Junior para ingressar na área e construir</p> 
        <p>uma carreira na profissão que sempre me amarrei em aprender e praticar!</p>
        <p>criei esse portfólio para me apresentar para os recurtadores da melhor</p>
        <p>forma, praticando e desenvolvendo! conheça sobre mim, meus serviços</p>
        <p>tecnologias que tenho conhecimento e meus contatos.</p>
        </div>
        <h1 className="hello3">Projeto feito com:</h1> 

      <Lottie
        animationData={reactAnimation}
        loop={true}
        className="reactAnimation"
      />

      <Lottie
        animationData={typescriptAnimation}
        loop={true}
        className="tsAnimation"
      />

      <Lottie
        animationData={cssAnimation}
        loop={true}
        className="cssAnimation"
      />

       <Lottie
        animationData={officeAnimation}
        loop={true}
        className="officeAnimation"
      />
      </section>

      <section id="page2">
        <h1>Page 2</h1>
      </section>
      <section id="page3">
        <h1>Page 3</h1>
      </section>
      <section id="page4">
        <h1>Page 4</h1>
      </section>
      <section id="page5">
        <h1>Page 5</h1>
      </section>
    </div>
  );
}

export default App;
