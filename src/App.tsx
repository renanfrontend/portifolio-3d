import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef } from 'react';
import './App.css';

const profile = {
  name: 'Renan Augusto dos Santos',
  role: 'Desenvolvedor Frontend Sênior',
  summary:
    'Transformo ideias em aplicações web modernas, acessíveis e performáticas usando React, TypeScript e Next.js.',
  highlights: [
    'Mais de 6 anos de experiência em Frontend',
    'Especialista em React, TypeScript, Next.js e arquitetura de interface',
    'Foco em interfaces ricas, acessíveis e de alta performance',
    'Entrega de produtos digitais escaláveis e com ótima experiência do usuário',
  ],
  skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Three.js', 'Node.js', 'Git'],
  projects: [
    {
      title: 'mwm-portal',
      description:
        'Portal de gestão empresarial com React e TypeScript, focado em dashboards e usabilidade moderna.',
      link: 'https://github.com/renanfrontend/mwm-portal',
    },
    {
      title: 'escudo-cidadao',
      description:
        'Aplicação TypeScript para proteger dados e melhorar a experiência de cidadãos em plataformas digitais.',
      link: 'https://github.com/renanfrontend/escudo-cidadao',
    },
    {
      title: 'portfolio-3d',
      description:
        'Portfólio pessoal com visual 3D em React e Three.js, destacando projetos e presença digital.',
      link: 'https://github.com/renanfrontend/portifolio-3d',
    },
    {
      title: 'insta-smart-unfollow',
      description:
        'Ferramenta Python para automação inteligente de unfollow em contas do Instagram.',
      link: 'https://github.com/renanfrontend/insta-smart-unfollow',
    },
  ],
  contact: {
    email: 'renan.gabba@gmail.com',
    linkedin: 'https://www.linkedin.com/in/renan-augusto-santos/',
    github: 'https://github.com/renanfrontend',
  },
};

function Robot() {
  const group = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const legGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = 0.35 + Math.sin(t / 2) * 0.08;
      group.current.position.y = Math.sin(t * 1.5) * 0.12;
    }
    if (leftArm.current && rightArm.current) {
      leftArm.current.rotation.x = Math.sin(t * 3) * 0.35;
      rightArm.current.rotation.x = Math.cos(t * 3) * 0.35;
    }
    if (legGroup.current) {
      legGroup.current.rotation.x = Math.sin(t * 2.25) * 0.1;
    }
  });

  return (
    <group ref={group} position={[0, -0.7, 0]}>
      <mesh position={[0, 1.15, 0]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color="#d1d5db" metalness={0.25} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.68, 0.45]} rotation={[0.2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.18, 16]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[-0.18, 1.25, 0.35]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0.18, 1.25, 0.35]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0, 0.8, -0.4]}>
        <boxGeometry args={[0.2, 0.12, 0.02]} />
        <meshStandardMaterial color="#93c5fd" />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[1.0, 1.1, 0.55]} />
        <meshStandardMaterial color="#111827" metalness={0.2} roughness={0.4} />
      </mesh>
      <group ref={leftArm} position={[-0.7, 0.85, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.7, 16]} />
          <meshStandardMaterial color="#4b5563" metalness={0.2} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.8, 0]}>
          <boxGeometry args={[0.22, 0.24, 0.22]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.35} roughness={0.25} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.7, 0.85, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.7, 16]} />
          <meshStandardMaterial color="#4b5563" metalness={0.2} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.8, 0]}>
          <boxGeometry args={[0.22, 0.24, 0.22]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.35} roughness={0.25} />
        </mesh>
      </group>
      <group ref={legGroup} position={[0, -0.2, 0]}>
        <mesh position={[-0.25, -0.7, 0]}>
          <boxGeometry args={[0.22, 0.6, 0.24]} />
          <meshStandardMaterial color="#262626" metalness={0.1} roughness={0.5} />
        </mesh>
        <mesh position={[0.25, -0.7, 0]}>
          <boxGeometry args={[0.22, 0.6, 0.24]} />
          <meshStandardMaterial color="#262626" metalness={0.1} roughness={0.5} />
        </mesh>
      </group>
      <mesh position={[0, 0.55, 0.45]}>
        <boxGeometry args={[0.6, 0.12, 0.05]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.4} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.95, 0.55]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#fecaca" />
      </mesh>
    </group>
  );
}

function App() {
  return (
    <div className="app-container">
      <div className="canvas-bg">
        <Canvas camera={{ position: [2.5, 2, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[6, 6, 5]} intensity={1.2} />
          <pointLight position={[-4, 3, 2]} intensity={0.5} color="#8b5cf6" />
          <Robot />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
        </Canvas>
      </div>

      <main className="content">
        <header className="header">
          <div className="brand">RenanFrontend</div>
          <nav className="nav">
            <a href="#about">Sobre</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projetos</a>
            <a href="#contact">Contato</a>
          </nav>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <span className="eyebadge">Desenvolvedor</span>
            <h1>Olá, eu sou {profile.name}.</h1>
            <p>{profile.summary}</p>
            <div className="hero-buttons">
              <a className="btn" href="#projects">
                Ver projetos
              </a>
              <a className="btn secondary" href="#contact">
                Fale comigo
              </a>
            </div>
          </div>

          <div className="hero-card card">
            <h2>Resumo</h2>
            <p>
              Desenvolvo aplicações web com foco em performance, acessibilidade e design moderno.
              Meu trabalho une lógica eficiente com experiência visual e usabilidade.
            </p>
            <ul className="highlight-list">
              {profile.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section about-grid">
          <div className="card">
            <h2>Sobre mim</h2>
            <p>
              Sou Renan Augusto dos Santos, desenvolvedor frontend sênior com mais de seis anos criando
              ecossistemas digitais de alto impacto. Combino arquitetura de software, interfaces ricas e
              boas práticas de acessibilidade para entregar soluções escaláveis.
            </p>
          </div>
          <div className="card">
            <h2>O que faço</h2>
            <p>
              Crio aplicações web modernas com React, TypeScript e Next.js, focando em performance,
              usabilidade e experiências visuais avançadas — incluindo componentes 3D e interfaces
              responsivas.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skills-list">
            {profile.skills.map((skill) => (
              <div key={skill} className="skill-item">
                <span>{skill}</span>
                <span>✓</span>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projetos</h2>
          <div className="projects-grid">
            {profile.projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link}>Ver detalhes</a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <h2>Contato</h2>
          <div className="contact-grid">
            <div className="card">
              <h3>Email</h3>
              <p>{profile.contact.email}</p>
            </div>
            <div className="card">
              <h3>Redes</h3>
              <p>
                <a href={profile.contact.linkedin}>LinkedIn</a>
                <br />
                <a href={profile.contact.github}>GitHub</a>
              </p>
            </div>
          </div>
        </section>

        <footer className="footer">
          Portfólio de Renan Augusto dos Santos — React, TypeScript e Three.js.
        </footer>
      </main>
    </div>
  );
}

export default App;
