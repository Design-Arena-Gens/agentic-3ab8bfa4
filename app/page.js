'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [activeDemo, setActiveDemo] = useState(null);

  const transitions = [
    {
      id: 1,
      name: 'Morphing Blob Transition',
      description: 'Organic shape-shifting blobs that morph between states with elastic physics',
      demoType: 'blob'
    },
    {
      id: 2,
      name: 'Liquid Wave Reveal',
      description: 'Content reveals through flowing liquid waves with realistic fluid motion',
      demoType: 'wave'
    },
    {
      id: 3,
      name: 'Gooey Menu Effect',
      description: 'Navigation items with viscous goo effect using SVG filters and smooth transitions',
      demoType: 'gooey'
    },
    {
      id: 4,
      name: 'Elastic Hover Distortion',
      description: 'Cards that stretch and distort with fluid elasticity on hover',
      demoType: 'elastic'
    },
    {
      id: 5,
      name: 'Liquid Morph Button',
      description: 'Buttons that transform into liquid puddles and reform with organic movement',
      demoType: 'button'
    },
    {
      id: 6,
      name: 'Viscous Slide Transition',
      description: 'Page transitions with thick, sticky liquid pull effect',
      demoType: 'slide'
    },
    {
      id: 7,
      name: 'Droplet Splash Effect',
      description: 'Water droplet impact simulation with realistic splash and ripple physics',
      demoType: 'droplet'
    },
    {
      id: 8,
      name: 'Magnetic Liquid Pull',
      description: 'Elements attracted with liquid stretching towards cursor like magnetic fluid',
      demoType: 'magnetic'
    }
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Premium Liquid Transitions</h1>
        <p className={styles.subtitle}>Cutting-edge fluid animations for modern websites</p>
      </header>

      <main className={styles.main}>
        {transitions.map((transition) => (
          <section key={transition.id} className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{transition.name}</h2>
              <p className={styles.sectionDescription}>{transition.description}</p>
            </div>

            <div className={styles.demoContainer}>
              <div className={styles.demo}>
                {transition.demoType === 'blob' && <BlobDemo />}
                {transition.demoType === 'wave' && <WaveDemo />}
                {transition.demoType === 'gooey' && <GooeyDemo />}
                {transition.demoType === 'elastic' && <ElasticDemo />}
                {transition.demoType === 'button' && <ButtonDemo />}
                {transition.demoType === 'slide' && <SlideDemo />}
                {transition.demoType === 'droplet' && <DropletDemo />}
                {transition.demoType === 'magnetic' && <MagneticDemo />}
              </div>

              <div className={styles.codeContainer}>
                <button
                  className={styles.codeToggle}
                  onClick={() => setActiveDemo(activeDemo === transition.id ? null : transition.id)}
                >
                  {activeDemo === transition.id ? '▼' : '▶'} View Code
                </button>
                {activeDemo === transition.id && (
                  <pre className={styles.code}>
                    <code>{getCode(transition.demoType)}</code>
                  </pre>
                )}
              </div>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

function BlobDemo() {
  return (
    <div className={styles.blobContainer}>
      <div className={styles.blob}></div>
      <p className={styles.demoText}>Hover to morph</p>
    </div>
  );
}

function WaveDemo() {
  const [active, setActive] = useState(false);
  return (
    <div className={styles.waveContainer} onClick={() => setActive(!active)}>
      <div className={`${styles.waveContent} ${active ? styles.waveActive : ''}`}>
        <div className={styles.wave}></div>
        <div className={styles.waveText}>Click to reveal</div>
      </div>
    </div>
  );
}

function GooeyDemo() {
  return (
    <div className={styles.gooeyContainer}>
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="gooey" />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop"/>
          </filter>
        </defs>
      </svg>
      <div className={styles.gooeyMenu}>
        <div className={styles.gooeyItem}>1</div>
        <div className={styles.gooeyItem}>2</div>
        <div className={styles.gooeyItem}>3</div>
      </div>
      <p className={styles.demoText}>Hover over circles</p>
    </div>
  );
}

function ElasticDemo() {
  return (
    <div className={styles.elasticContainer}>
      <div className={styles.elasticCard}>
        <span>Hover Me</span>
      </div>
    </div>
  );
}

function ButtonDemo() {
  const [clicked, setClicked] = useState(false);
  return (
    <div className={styles.buttonContainer}>
      <button
        className={`${styles.liquidButton} ${clicked ? styles.liquidButtonClicked : ''}`}
        onClick={() => {
          setClicked(true);
          setTimeout(() => setClicked(false), 1200);
        }}
      >
        Click Me
      </button>
    </div>
  );
}

function SlideDemo() {
  const [slide, setSlide] = useState(false);
  return (
    <div className={styles.slideContainer}>
      <div className={`${styles.slidePanel} ${slide ? styles.slidePanelActive : ''}`}>
        <div className={styles.slideContent}>New Content</div>
      </div>
      <button className={styles.slideButton} onClick={() => setSlide(!slide)}>
        Toggle Slide
      </button>
    </div>
  );
}

function DropletDemo() {
  const [drops, setDrops] = useState([]);

  const createDrop = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setDrops(prev => [...prev, { id, x, y }]);
    setTimeout(() => {
      setDrops(prev => prev.filter(d => d.id !== id));
    }, 1000);
  };

  return (
    <div className={styles.dropletContainer} onClick={createDrop}>
      {drops.map(drop => (
        <div
          key={drop.id}
          className={styles.droplet}
          style={{ left: drop.x, top: drop.y }}
        />
      ))}
      <p className={styles.demoText}>Click anywhere</p>
    </div>
  );
}

function MagneticDemo() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      className={styles.magneticContainer}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={styles.magneticElement}
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      >
        Magnetic
      </div>
    </div>
  );
}

function getCode(type) {
  const codes = {
    blob: `.blob {
  width: 200px;
  height: 200px;
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  animation: morph 8s ease-in-out infinite;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.blob:hover {
  border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%;
  transform: scale(1.1) rotate(10deg);
}

@keyframes morph {
  0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
  25% { border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%; }
  50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
  75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
}`,

    wave: `.wave {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 0%;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  transition: height 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.wave::before {
  content: '';
  position: absolute;
  top: -20px;
  width: 200%;
  height: 40px;
  background: inherit;
  border-radius: 50%;
  animation: wave 3s ease-in-out infinite;
}

.waveActive .wave {
  height: 100%;
}

@keyframes wave {
  0%, 100% { transform: translateX(0) translateY(0); }
  50% { transform: translateX(-25%) translateY(-10px); }
}`,

    gooey: `.gooeyMenu {
  display: flex;
  gap: 20px;
  filter: url(#gooey);
}

.gooeyItem {
  width: 60px;
  height: 60px;
  background: #667eea;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.gooeyItem:hover {
  transform: scale(1.3);
}

/* SVG Filter in HTML */
<filter id="gooey">
  <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
  <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/>
</filter>`,

    elastic: `.elasticCard {
  width: 200px;
  height: 120px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  transform-origin: center;
}

.elasticCard:hover {
  transform: scale(1.1) perspective(500px) rotateY(10deg);
  box-shadow: 0 20px 60px rgba(102, 126, 234, 0.6);
}`,

    button: `.liquidButton {
  padding: 20px 40px;
  background: linear-gradient(45deg, #667eea, #764ba2);
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.liquidButtonClicked {
  animation: liquidMorph 1.2s ease;
}

@keyframes liquidMorph {
  0% { border-radius: 50px; transform: scale(1); }
  25% { border-radius: 50% 20% 50% 20%; transform: scale(0.9, 1.1); }
  50% { border-radius: 20% 50% 20% 50%; transform: scale(1.2, 0.8); }
  75% { border-radius: 50% 50% 20% 20%; transform: scale(0.95, 1.05); }
  100% { border-radius: 50px; transform: scale(1); }
}`,

    slide: `.slidePanel {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, #667eea, #764ba2);
  clip-path: circle(0% at 50% 50%);
  transition: clip-path 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.slidePanelActive {
  clip-path: circle(150% at 50% 50%);
}

/* Alternative with custom easing */
transition: clip-path 0.8s cubic-bezier(0.87, 0, 0.13, 1);`,

    droplet: `.droplet {
  position: absolute;
  width: 20px;
  height: 20px;
  background: radial-gradient(circle, #667eea, #764ba2);
  border-radius: 50%;
  pointer-events: none;
  animation: splash 1s ease-out forwards;
}

@keyframes splash {
  0% {
    transform: scale(0);
    opacity: 1;
  }
  50% {
    transform: scale(2);
    border-radius: 50% 50% 30% 30%;
  }
  100% {
    transform: scale(4) translateY(20px);
    opacity: 0;
    border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  }
}`,

    magnetic: `.magneticElement {
  width: 150px;
  height: 150px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: bold;
  transition: transform 0.2s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  cursor: pointer;
}

/* JavaScript for dynamic transform */
element.style.transform =
  \`translate(\${x * 0.3}px, \${y * 0.3}px)\`;`
  };

  return codes[type] || '';
}
