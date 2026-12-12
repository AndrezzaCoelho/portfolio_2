import React from 'react';
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import './App.css'; // Conexão com o seu arquivo de estilos separado

// Imports de Imagens
import tropicaliaImg from './assets/Captura de tela de 2026-07-04 16-23-28.png';
import animacronoImg from './assets/animacrono.png';
import blogSimpsonsImg from './assets/Captura de tela de 2026-07-04 16-50-52.png';
import serbankImg from './assets/serbank.png';
import controleEventosImg from './assets/Captura de tela de 2026-07-04 18-41-02.png';
import zequinhaImg from './assets/Captura de tela de 2026-07-04 18-04-15.png';
import foodExplorerImg from './assets/food-explorer.jpg';
import monksImg from './assets/monks.png';
import robonotasImg from './assets/robonotas.png';
import amigoSecretoImg from './assets/amigo-secreto.png';
import perfilUsuarioImg from './assets/perfil-usuario.png';
import portfolioWebImg from './assets/portfolio-web.png';
import jogoAmigoSecretoImg from './assets/jogo-amigo-secreto.png';

// Objeto de dados para evitar repetição de HTML (Código DRY)
const PROJETOS_DATA = [
  {
    id: 'animacrono',
    tag: 'FRONT-END / API INTEGRATION',
    titulo: 'AnimaCrono',
    descricao: 'Aplicação web de catálogo de filmes desenvolvida com React, Vite e TypeScript, consumindo a API do TMDB. Conta com página inicial com destaque e catálogos por década (anos 80, 90, 2000 e 2020), busca de filmes e página de detalhes com sinopse, nota e elenco. Deploy publicado no GitHub Pages.',
    imagem: animacronoImg,
    badges: ['React.js', 'TypeScript', 'Vite', 'API do TMDB'],
    demo: 'https://andrezzacoelho.github.io/AnimaCrono/',
    repo: 'https://github.com/AndrezzaCoelho/AnimaCrono'
  },
  {
    id: 'serbank',
    tag: 'MOBILE DEVELOPMENT / FINTECH',
    titulo: 'SerBank · App Bancário',
    descricao: 'Aplicativo bancário mobile desenvolvido com React Native, Expo e TypeScript. Conta com cadastro e login de usuário, tela inicial com saldo, metas e transações, histórico e fluxo completo de Pix (valor, contatos, QR Code e comprovante). Os dados são persistidos localmente com AsyncStorage e a versão web está publicada no GitHub Pages para demonstração.',
    imagem: serbankImg,
    badges: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage'],
    demo: 'https://andrezzacoelho.github.io/SerBank/',
    repo: 'https://github.com/AndrezzaCoelho/SerBank'
  },
  {
    id: 'simpsons',
    tag: 'WEB & MOBILE / API INTEGRATION',
    titulo: 'Blog Simpsons',
    descricao: 'Blog temático focado na listagem e detalhamento de personagens. O projeto implementa renderização dinâmica de páginas com roteamento estruturado, componentização modular e consumo de dados através de uma API externa.',
    imagem: blogSimpsonsImg,
    badges: ['Angular', 'Ionic', 'TypeScript / API'],
    demo: 'https://andrezzacoelho.github.io/Blog-Simpsons/',
    repo: 'https://github.com/AndrezzaCoelho/Blog-Simpsons'
  },
  {
    id: 'eventos',
    tag: 'FRONT-END ENGINEERING / CRUD',
    titulo: 'Controle de Eventos',
    descricao: 'Aplicação web completa para gerenciamento de eventos com operações CRUD (Criar, Ler, Atualizar e Deletar). Implementa validação de formulários, manipulação assíncrona do DOM e simulação de persistência.',
    imagem: controleEventosImg,
    badges: ['JavaScript ES6+', 'DOM Manipulation', 'LocalStorage'],
    repo: 'https://github.com/AndrezzaCoelho/Sistema_de_Cadastro_e_Controle_Eventos'
  },
  {
    id: 'tropicalia',
    tag: 'FRONT-END / E-COMMERCE',
    titulo: 'Tropicália Flowers',
    descricao: 'Plataforma de e-commerce interativa voltada para a venda de arranjos tropicais. Conta com catálogo dinâmico de produtos, gerenciamento estruturado de carrinho de compras e persistência de dados local.',
    imagem: tropicaliaImg,
    badges: ['JavaScript', 'LocalStorage', 'HTML5/CSS3'],
    demo: 'https://andrezzacoelho.github.io/Tropicalia_Flowers/',
    repo: 'https://github.com/AndrezzaCoelho/Tropicalia_Flowers'
  },
  {
    id: 'zequinha',
    tag: 'GAME DEV / LOGIC & GRAPHICS',
    titulo: 'Zequinha em Olinda',
    descricao: 'Jogo de adivinhação e aventura com temática cultural do Carnaval de Pernambuco. Desenvolvido em Java, o projeto desafia o usuário a encontrar o personagem escondido usando dicas lógicas e elementos gráficos gerados via código.',
    imagem: zequinhaImg,
    badges: ['Processing 4', 'Java', 'Game Logic', 'Canvas Graphics'],
    repo: 'https://github.com/AndrezzaCoelho/Jogo-Zequinha'
  },
  {
    id: 'robonotas',
    tag: 'AUTOMAÇÃO / PYTHON',
    titulo: 'RoboNotas · XML para Excel',
    descricao: 'Ferramenta em Python que automatiza a leitura de arquivos XML de Notas Fiscais de Serviço (NFS-e) e gera relatórios detalhados em Excel, com extração de CNPJ, razão social e impostos e cálculo automático de retenções. Elimina a digitação manual em processos contábeis.',
    imagem: robonotasImg,
    badges: ['Python', 'Automação', 'XML', 'Excel'],
    repo: 'https://github.com/AndrezzaCoelho/XML-to-Excel-Automator'
  },
  {
    id: 'food-explorer',
    tag: 'FULLSTACK / E-COMMERCE',
    titulo: 'Food Explorer',
    descricao: 'Aplicação web para exploração e gerenciamento de pedidos de alimentos, com login, cadastro de conta, cardápio, pedidos e área do usuário, integrada a um backend.',
    imagem: foodExplorerImg,
    badges: ['JavaScript', 'Node.js', 'Autenticação'],
    demo: 'https://food-explorer-sepia-gamma.vercel.app/',
    repo: 'https://github.com/AndrezzaCoelho/Food-Explorer'
  },
  {
    id: 'monks',
    tag: 'FRONT-END / LANDING PAGE',
    titulo: 'Landing Page Monks',
    descricao: 'Landing page institucional responsiva desenvolvida como estudo de caso de interface moderna para e-commerce, com HTML5 semântico, acessibilidade (WCAG) e JavaScript orientado a objetos.',
    imagem: monksImg,
    badges: ['HTML5', 'CSS3', 'JavaScript', 'Acessibilidade'],
    demo: 'https://andrezzacoelho.github.io/case123_monks/',
    repo: 'https://github.com/AndrezzaCoelho/case123_monks'
  },
  {
    id: 'perfil-usuario',
    tag: 'FULLSTACK / DESAFIO TÉCNICO',
    titulo: 'Perfil de Usuário · Sync360',
    descricao: 'Desafio técnico fullstack de gestão de perfil de usuário, com aplicação web completa para cadastrar, editar e persistir informações de perfil de forma intuitiva.',
    imagem: perfilUsuarioImg,
    badges: ['React', 'Node.js', 'MySQL'],
    demo: 'https://sync-360-desafio.vercel.app',
    repo: 'https://github.com/AndrezzaCoelho/Perfil_do_usuario'
  },
  {
    id: 'amigo-secreto',
    tag: 'FRONT-END / INTERATIVO',
    titulo: 'Sorteio Amigo Secreto',
    descricao: 'Aplicação interativa de sorteio de amigo secreto direto no navegador, com cadastro de participantes, visualização da lista e sorteio de forma prática e divertida.',
    imagem: amigoSecretoImg,
    badges: ['JavaScript', 'HTML5', 'CSS3'],
    demo: 'https://andrezzacoelho.github.io/challenge-amigo-secreto/',
    repo: 'https://github.com/AndrezzaCoelho/challenge-amigo-secreto'
  },
  {
    id: 'tropicalia01',
    tag: 'FRONT-END / E-COMMERCE',
    titulo: 'Tropicália Flowers · Vercel',
    descricao: 'Versão da plataforma de e-commerce de arranjos tropicais publicada na Vercel, com catálogo dinâmico de produtos e carrinho de compras.',
    imagem: tropicaliaImg,
    badges: ['JavaScript', 'HTML5/CSS3', 'Vercel'],
    demo: 'https://tropicalia-flowers-jcjulio20060s-projects.vercel.app',
    repo: 'https://github.com/AndrezzaCoelho/Tropicalia_Flowers01'
  },
  {
    id: 'portfolio-web',
    tag: 'FRONT-END / PORTFÓLIO',
    titulo: 'Portfólio Web',
    descricao: 'Primeira versão do meu portfólio de desenvolvimento web, vitrine dos projetos e da minha transição de carreira para a tecnologia.',
    imagem: portfolioWebImg,
    badges: ['HTML5', 'CSS3', 'JavaScript'],
    demo: 'https://andrezzacoelho.github.io/portfolio-web-andrezza/',
    repo: 'https://github.com/AndrezzaCoelho/portfolio-web-andrezza'
  },
  {
    id: 'estudos-git',
    tag: 'ESTUDOS / GIT',
    titulo: 'Jornada de Estudos em Git',
    descricao: 'Repositório que documenta minha jornada de aprendizado em Git, dos comandos básicos aos conceitos avançados de controle de versão, com exemplos práticos e anotações.',
    imagem: jogoAmigoSecretoImg,
    badges: ['Git', 'GitHub', 'Controle de Versão'],
    demo: 'https://andrezzacoelho.github.io/jogo_amigo_secreto/',
    repo: 'https://github.com/AndrezzaCoelho/jogo_amigo_secreto'
  }
];

const EXPERIENCIAS_DATA = [
  {
    id: 'agr',
    cargo: 'Estagiária de Automação',
    empresa: 'AGR Contábil · Recife/PE',
    periodo: 'nov/2025 – nov/2026',
    descricao: 'Automação de processos com Python e integração e manipulação de dados entre sistemas ERP (Gclick, Jettax e Domínio). Desenvolvimento de ferramentas com Python e IA generativa, como o robô conversor de XML para Excel e o gerenciador de certificado digital, além de validação de documentos e apoio em tecnologia.',
    badges: ['Python', 'Automação', 'ERPs', 'IA Generativa', 'Excel']
  },
  {
    id: 'contax',
    cargo: 'Atendente de Suporte',
    empresa: 'Contax · Recife/PE',
    periodo: 'fev/2013 – out/2013',
    descricao: 'Atendimento e suporte ao cliente em call center, com resolução de demandas, registro de atendimentos e comunicação clara e paciente.',
    badges: ['Suporte ao Cliente', 'Comunicação', 'Atendimento']
  },
  {
    id: 'giraffas',
    cargo: 'Operadora de Caixa',
    empresa: 'Giraffas · Recife/PE',
    periodo: 'fev/2011 – out/2012',
    descricao: 'Atendimento ao cliente e operação de caixa, com responsabilidade, organização e trabalho em equipe em ambiente de ritmo intenso.',
    badges: ['Atendimento ao Cliente', 'Organização', 'Trabalho em Equipe']
  },
  {
    id: 'uninassau',
    cargo: 'Bacharelado em Ciência da Computação',
    empresa: 'UNINASSAU · Recife/PE',
    periodo: '6º período · conclusão dez/2027',
    descricao: 'Formação em andamento com projetos acadêmicos em Java, Spring Boot e Angular, além de estudos em estruturas de dados, banco de dados, linguagens formais e redes neurais.',
    badges: ['Ciência da Computação', 'Java', 'Spring Boot', 'Angular']
  }
];

const HABILIDADES_DATA = [
  {
    id: 'linguagens',
    titulo: 'Linguagens de Programação',
    itens: ['Python', 'JavaScript', 'TypeScript', 'Java (acadêmico)', 'SQL', 'HTML5', 'CSS3']
  },
  {
    id: 'desenvolvimento',
    titulo: 'Desenvolvimento Web e Mobile',
    itens: ['React', 'React Native', 'Expo', 'Angular (acadêmico)', 'Spring Boot (acadêmico)', 'APIs REST', 'Vite']
  },
  {
    id: 'dados',
    titulo: 'Dados e Automação',
    itens: ['Automação com Python', 'Análise de Dados', 'Bancos de Dados Relacionais', 'Excel Intermediário', 'Ferramentas de BI (familiaridade)', 'IA Generativa']
  },
  {
    id: 'ferramentas',
    titulo: 'Ferramentas e Sistemas',
    itens: ['Git', 'GitHub', 'Figma', 'UX/UI', 'ERPs (Gclick, Jettax, Domínio)', 'Metodologias Ágeis', 'Linux (comandos básicos)']
  }
];

const PALAVRAS_CHAVE = [
  'Python', 'Automação', 'Análise de Dados', 'React', 'React Native', 'TypeScript',
  'JavaScript', 'SQL', 'ERP', 'IA Generativa', 'UX/UI', 'Desenvolvimento Web', 'Desenvolvimento Mobile'
];

function App() {
  return (
    <div className="app-container">
      
      {/* 1. BARRA DE NAVEGAÇÃO */}
      <nav className="navbar">
        <h2 className="nav-logo">
          ANDREZZA<span> COELHO</span>
        </h2>
        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#experiencia">Experiência</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>

      {/* 2. SEÇÃO HERO */}
      <header id="sobre" className="hero">
        <p className="hero-tag">
          Desenvolvedora Júnior | Python · Automação · Análise de Dados
        </p>
        <h1 className="hero-titulo">
          Transformo processos manuais em <span>automações que economizam tempo</span>.
        </h1>
        <p className="hero-descricao">
          Sou Andrezza Coelho. O que me define como profissional é a persistência: quando assumo
          um problema, estudo, testo e vou até encontrar a solução. Foi assim que aprendi
          automação na prática e que construí cada projeto deste portfólio. Sou focada, organizada
          e gosto de entender o processo antes de automatizar, porque tecnologia boa é a que
          resolve o problema de verdade, não só a que funciona. Também valorizo comunicação
          clara: explico o que estou fazendo, peço retorno e aprendo rápido com cada desafio novo.
        </p>
        <div className="palavras-chave">
          {PALAVRAS_CHAVE.map((palavra) => (
            <span className="palavra-chave" key={palavra}>{palavra}</span>
          ))}
        </div>
        <div className="btn-container">
          <a href="#projetos" className="btn-principal">Explorar Projetos</a>
          <a href="#contato" className="btn-secundario">Entrar em Contato</a>
        </div>
      </header>

      {/* 5. SEÇÃO DE PROJETOS */}
      <section id="projetos" className="projetos-secao">
        <div className="projetos-container">
          <h2>Projetos em Destaque</h2>
          <p className="projetos-subtitulo">
            Uma seleção de aplicações desenvolvidas para consolidar conceitos de arquitetura, interface, banco de dados e lógica de programação.
          </p>
          
          {/* GRID DINÂMICO DE CARDS */}
          <div className="projetos-grid">
            {PROJETOS_DATA.map((projeto) => (
              <div className="card" key={projeto.id}>
                <div className="card-imagem-container">
                  <img src={projeto.imagem} alt={projeto.titulo} className="card-img" />
                </div>
                <div className="card-conteudo">
                  <div className="card-tag">{projeto.tag}</div>
                  <h3 className="card-titulo">{projeto.titulo}</h3>
                  <p className="card-descricao">{projeto.descricao}</p>
                  <div className="badge-container">
                    {projeto.badges.map((badge, idx) => (
                      <span className="badge" key={idx}>{badge}</span>
                    ))}
                  </div>
                  {(projeto.demo || projeto.repo) && (
                    <div className="card-links">
                      {projeto.demo && (
                        <a href={projeto.demo} target="_blank" rel="noopener noreferrer" className="card-link-demo">
                          Ver projeto
                        </a>
                      )}
                      {projeto.repo && (
                        <a href={projeto.repo} target="_blank" rel="noopener noreferrer" className="card-link-repo">
                          <FaGithub /> GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. SEÇÃO DE EXPERIÊNCIA */}
      <section id="experiencia" className="experiencia-secao">
        <div className="projetos-container">
          <h2>Experiência e Formação</h2>
          <p className="projetos-subtitulo">
            Trajetória profissional e acadêmica: automação com Python, integração de dados entre ERPs, suporte ao cliente e Ciência da Computação.
          </p>
          <div className="experiencia-lista">
            {EXPERIENCIAS_DATA.map((exp) => (
              <article className="experiencia-item" key={exp.id}>
                <div className="experiencia-cabecalho">
                  <h3 className="card-titulo">{exp.cargo}</h3>
                  <span className="experiencia-periodo">{exp.periodo}</span>
                </div>
                <p className="experiencia-empresa">{exp.empresa}</p>
                <p className="card-descricao">{exp.descricao}</p>
                <div className="badge-container">
                  {exp.badges.map((badge, idx) => (
                    <span className="badge" key={idx}>{badge}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEÇÃO DE HABILIDADES E FERRAMENTAS */}
      <section id="habilidades" className="habilidades-secao">
        <div className="projetos-container">
          <h2>Habilidades e Ferramentas</h2>
          <p className="projetos-subtitulo">
            Tecnologias e ferramentas com as quais trabalho e tenho familiaridade, organizadas por área.
          </p>
          <div className="habilidades-grid">
            {HABILIDADES_DATA.map((grupo) => (
              <article className="habilidade-card" key={grupo.id}>
                <h3 className="card-titulo">{grupo.titulo}</h3>
                <div className="badge-container">
                  {grupo.itens.map((item) => (
                    <span className="badge" key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEÇÃO DE CONTATO / FOOTER REFORMULADA */}
      <footer id="contato" className="footer">
        <div className="footer-container">
          
          <div className="footer-main">
            <h2 className="footer-title">Vamos transformar ideias em soluções?</h2>
            <p className="footer-description">
              Sempre aberta a novos desafios tecnológicos, parcerias em automação de dados e projetos de software inovadores.
            </p>
          </div>

          <hr className="footer-divider" />

          <div className="footer-content">
            {/* Bloco de Informações Extras */}
            <div className="footer-info-block">
              <p className="footer-info-text">
                Para mais informações sobre os projetos em destaque, acesse meu{' '}
                <a href="https://github.com/AndrezzaCoelho" target="_blank" rel="noopener noreferrer" className="footer-info-link">
                  GitHub
                </a>
                , onde você encontrará todos os meus repositórios completos.
              </p>
            </div>

            {/* Bloco de Redes Sociais e Contato */}
            <div className="footer-actions">
              <div className="footer-socials">
                <a href="https://www.linkedin.com/in/andrezza-coelho" target="_blank" rel="noopener noreferrer" className="social-icon-link linkedin" title="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href="https://github.com/AndrezzaCoelho" target="_blank" rel="noopener noreferrer" className="social-icon-link github" title="GitHub">
                  <FaGithub />
                </a>
                <a href="https://wa.me/5581991983793" target="_blank" rel="noopener noreferrer" className="social-icon-link whatsapp" title="WhatsApp">
                  <FaWhatsapp />
                </a>
                <a href="mailto:andrezzacoelhoabril26@gmail.com" className="social-icon-link email" title="E-mail">
                  <FaEnvelope />
                </a>
              </div>
              
              <span className="footer-email-text">andrezzacoelhoabril26@gmail.com</span>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} Andrezza Coelho. Todos os direitos reservados.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;