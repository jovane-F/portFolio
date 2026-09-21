import React, { useRef, useState, useMemo, Suspense } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera } from '@react-three/drei';
import { useTranslation } from 'react-i18next';
import * as THREE from 'three';
import './i18n';

// --- CONFIGURATIONS ANIMATIONS CENTRALISÉES ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// --- COMPOSANT : COURBES LUMINEUSES (HERO) ---
function FloatingCurves() {
  const groupRef = useRef();
  const numLines = 3;
  
  const lineGeometries = useMemo(() => {
    return Array.from({ length: numLines }).map((_, lineIndex) => {
      const points = [];
      for (let i = 0; i <= 60; i++) {
        const ratio = i / 60;
        const angle = ratio * Math.PI * 4 + (lineIndex * Math.PI * 2 / numLines);
        const x = (5 + Math.sin(ratio * 10)) * Math.cos(angle);
        const y = ratio * 16 - 8;
        const z = (5 + Math.sin(ratio * 10)) * Math.sin(angle) - 4;
        points.push(new THREE.Vector3(x, y, z));
      }
      return new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(points).getPoints(100));
    });
  }, [numLines]);

  return (
    <group ref={groupRef}>
      {lineGeometries.map((geo, i) => (
        <line key={i} geometry={geo}>
          <lineBasicMaterial color="#00ffff" transparent opacity={0.3} />
        </line>
      ))}
    </group>
  );
}

// --- COMPOSANT : CUBE VORTEX (HERO) ---
function CubeVortex() {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const nbCubes = 12;
  const cubes = useMemo(() => Array.from({ length: nbCubes }), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.z = t * 0.08;
      groupRef.current.children.forEach((child, i) => {
        const speed = hovered ? 1.4 : 0.6;
        child.rotation.y = t * speed + (i * 0.15);
        child.rotation.x = t * speed * 0.4;
        const baseScale = 0.85 + (i / nbCubes) * 0.3;
        child.scale.set(baseScale, baseScale, baseScale);
      });
    }
  });

  return (
    <group ref={groupRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {cubes.map((_, i) => (
        <mesh key={i}>
          <boxGeometry args={[1.3, 1.3, 1.3]} />
          <meshBasicMaterial color="#00f2ff" wireframe transparent opacity={0.55 - (i / nbCubes)} />
        </mesh>
      ))}
      <mesh scale={0.95}>
        <boxGeometry args={[1.3, 1.3, 1.3]} />
        <meshBasicMaterial color="#0843a2" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

// --- COMPOSANT : APERÇU DU PROJET AVEC LE QR CODE INTÉGRÉ ---
const ARProjectCardPreview = React.memo(({ url, title, accentColor = "00f2ff" }) => {
  const { t } = useTranslation();
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}&color=${accentColor}&bgcolor=050505`;

  return (
    <div className="w-full h-full min-h-[400px] bg-gradient-to-br from-blue-950/20 to-[#07070a] flex flex-col items-center justify-center p-6 relative group/qr">
      <div className="absolute w-48 h-48 rounded-full blur-3xl group-hover/qr:opacity-40 transition-all duration-500 opacity-20" style={{ backgroundColor: `#${accentColor}` }} />

      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className="p-3 bg-[#050505] border border-white/10 rounded-2xl shadow-xl transition-all duration-500 group-hover/qr:border-blue-500/50">
          <img 
            src={qrCodeUrl} 
            alt={`QR Code ${title}`} 
            className="w-40 h-40 md:w-44 md:h-44 rounded-lg"
          />
        </div>

        <div className="text-center">
          <p className="text-[10px] font-black tracking-widest uppercase mb-1" style={{ color: `#${accentColor}` }}>
            {t('qr_scan_preview')}
          </p>
          <p className="text-gray-400 text-[11px] max-w-[220px] leading-relaxed">
            {t('qr_scan_desc')}
          </p>
        </div>
      </div>
    </div>
  );
});

// --- COMPOSANT : BARRE DE PROGRESSION EN CERCLE ---
function SkillCircle({ name, percentage, color }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-30px" });
  
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div ref={ref} className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 relative group hover:border-white/20 transition-all shadow-lg hover:shadow-black/50">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="48" cy="48" r={radius} stroke="rgba(255,255,255,0.04)" strokeWidth="6" fill="transparent" />
          <motion.circle 
            cx="48" 
            cy="48" 
            r={radius} 
            stroke={color} 
            strokeWidth="6" 
            fill="transparent" 
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute font-black text-sm tracking-tighter" style={{ color }}>{percentage}%</span>
      </div>
      <span className="font-bold text-[10px] md:text-xs text-center uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors px-1 leading-tight">{name}</span>
    </div>
  );
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPhotoZoomed, setIsPhotoZoomed] = useState(false);
  const [selectedCertif, setSelectedCertif] = useState(null);

  // --- ÉTATS POUR GÉRER L'ENVOI DU FORMULAIRE WEB3FORMS ---
  const [formStatus, setFormStatus] = useState({ loading: false, success: null, message: '' });

  const handleSubmitContact = async (event) => {
    event.preventDefault();
    setFormStatus({ loading: true, success: null, message: t('sending_message') || 'Envoi en cours...' });

    const formData = new FormData(event.target);
    // Insérez votre clé Web3Forms ci-dessous
    formData.append('access_key', '2ef85515-6288-444a-8d1a-eb39f6730557');
    formData.append('subject', 'Nouveau message de contact depuis le Portfolio');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus({
          loading: false,
          success: true,
          message: t('message_sent_success') || 'Message envoyé avec succès !'
        });
        event.target.reset();
      } else {
        setFormStatus({
          loading: false,
          success: false,
          message: data.message || (t('message_sent_error') || 'Une erreur est survenue.')
        });
      }
    } catch (error) {
      setFormStatus({
        loading: false,
        success: false,
        message: t('message_network_error') || 'Erreur réseau, veuillez réessayer.'
      });
    }
  };

  const profile = {
    name: "Mogoue Jovane",
    fullName: "Mogoue Jovane",
    email: "Jovanemogoue@icloud.com",
    phone: "+237 692 16 00 37",
    location: "Bonaberi/Douala",
    avatar: "/jovane-profile.png"
  };

  const skills = {
    dev: [
      { name: "React / Next.js / Node.js", value: 85, color: "#00f2ff" },
      { name: "Vite.js / Tailwind CSS", value: 90, color: "#38bdf8" },
      { name: "Java", value: 75, color: "#f97316" },
      { name: "Python", value: 70, color: "#3776ab" },
      { name: "SQL / MySQLi", value: 80, color: "#a855f7" },
      { name: "Git + GitHub / Docker/Vercel / Netlify", value: 65, color: "#3f1e9a" },
    ],
    design: [
      { name: "Photoshop", value: 90, color: "#31a8ff" },
      { name: "Blender 3D", value: 65, color: "#ff9800" },
      { name: "Illustrator", value: 80, color: "#ff9a00" },
      { name: "CapCut / Video", value: 85, color: "#25f4ee" },
      { name: "Canva", value: 85, color: "#00c4cc" },
      { name: "Figma / UI Design", value: 85, color: "#f24e1e" }
    ]
  };

  const projects = [
    {
      title: "VinTerrorAR",
      category: "Augmented Reality",
      description: t('project_vinterror_desc'),
      tech: ["React", "AR.js", "Blender"],
      url: "https://roaring-tanuki-712543.netlify.app/",
      accent: "00f2ff"
    },
    {
      title: "Algolearn",
      category: t('icsc_title'),
      description: t('project_algolean_desc'),
      tech: ["Java", "GitHub", "UI Design"],
      url: "https://github.com/Algolearn237/Algolearn",
      accent: "3b82f6"
    },
    {
      title: "Femme-Lilac",
      category: "Web Application",
      description: t('project_femme_lilac_desc'),
      tech: ["Next.js", "TailwindCSS", "Framer Motion"],
      url: "https://femme-lilac.vercel.app",
      accent: "ec4899"
    }
  ];

  const certifications = [
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "FreeCodeCamp / CodeCamp",
      date: "2025",
      id: "FCC-JS-2025",
      image: "/JAVAScript.png",
      accent: "f7df1e",
      skills: ["Algorithms", "Data Structures", "ES6+", "JavaScript"]
    },
    {
      title: "ICSC Certification",
      issuer: "ICSC Organism",
      date: "2025",
      id: "ICSC-98231",
      image: "/icsc.jpeg",
      accent: "3b82f6",
      skills: ["Computer Science", "Logic", "Development"]
    },
    {
      title: "Scientific Computing with Python",
      issuer: "freeCodeCamp",
      date: "2026",
      id: "FCC-PYTHON-2026",
      image: "/PYTHON certification.png",
      accent: "00f2ff",
      skills: ["Python", "Algorithms", "Data Structures"]
    }
  ];

  const education = [
    { school: "IUC", degree: t('edu_iucL'), date: "2026 - 2027", status: t('status_in_progress') },
    { school: "IUC", degree: t('edu_iuc'), date: "2025 - 2026", status: t('status_completed') },
    { school: t('icsc_title'), degree: t('icsc'), date: "2025", status: t('status_completed') },
    { school: "CodeCamp", degree: t('javaScript'), date: "2025", status: t('status_completed') },
    { school: "EPFA-PRO", degree: t('edu_epfa'), date: "2024", status: t('status_completed') }
  ];

  return (
    <div className="min-h-screen w-full bg-[#050505] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden flex flex-col items-center">
      
      {/* --- NAVIGATION --- */}
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className="fixed top-0 left-0 right-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex justify-center">
        <div className="max-w-7xl w-full flex justify-between items-center">
          <div onClick={() => setIsModalOpen(true)} className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-full border-2 border-blue-500 overflow-hidden group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/20 bg-blue-950/40">
              <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover object-top" />
            </div>
            <div className="text-2xl font-black tracking-tighter hover:text-blue-400">
              JOVANE <span className="text-blue-500">MOGOUE</span>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
              {['fr', 'en', 'de'].map((lng) => (
                <button key={lng} onClick={() => i18n.changeLanguage(lng)} className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${i18n.language === lng ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}>
                  {lng}
                </button>
              ))}
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-400 uppercase tracking-widest">
              <a href="#projets" className="hover:text-white transition-colors">{t('nav_projects')}</a>
              <a href="#certifications" className="hover:text-white transition-colors">{t('nav_certifications')}</a>
              <a href="#parcours" className="hover:text-white transition-colors">{t('nav_path')}</a>
              <a href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded-full font-bold hover:bg-blue-700 transition-all tracking-tighter">{t('contact')}</a>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* --- MODAL PROFIL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setIsModalOpen(false); setIsPhotoZoomed(false); }} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-md bg-[#111] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl text-center">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-gray-500 hover:text-white">✕</button>
              <div onClick={() => setIsPhotoZoomed(true)} className="w-28 h-28 rounded-full border-4 border-blue-600 p-1 mb-4 mx-auto shadow-lg shadow-blue-500/20 cursor-zoom-in hover:scale-105 transition-transform overflow-hidden bg-blue-950/30">
                <img src={profile.avatar} className="w-full h-full rounded-full object-cover object-top" alt="Jovane" />
              </div>
              <h3 className="text-3xl font-black mb-1 leading-tight tracking-tighter">{profile.fullName}</h3>
              <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-8">{t('profile_role')}</p>
              
              <div className="w-full space-y-4 text-left">
                {[['phone_label', profile.phone], ['location_label', profile.location]].map(([label, val]) => (
                  <div key={label} className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] uppercase text-gray-500 font-bold mb-1 tracking-widest">{t(label)}</p>
                    <p className="text-sm font-medium text-white">{val}</p>
                  </div>
                ))}
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <p className="text-[10px] uppercase text-gray-500 font-bold mb-1 tracking-widest">{t('label_email')}</p>
                  <p className="text-sm font-medium text-white">{profile.email}</p>
                </div>
              </div>
            </motion.div>

            {isPhotoZoomed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsPhotoZoomed(false)} className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out">
                <motion.img initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} src={profile.avatar} className="max-w-full max-h-[85vh] rounded-3xl shadow-2xl border-4 border-blue-600 object-contain" alt="Zoom" />
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>

      {/* --- MODAL DE VISUALISATION D'IMAGE DE CERTIFICATION --- */}
      <AnimatePresence>
        {selectedCertif && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedCertif(null)} className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative w-full max-w-4xl bg-[#0f0f13] border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col">
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">{t('certif_official')}</span>
                  <h3 className="text-xl font-bold">{selectedCertif.title}</h3>
                  <p className="text-xs text-gray-400">{selectedCertif.issuer} — {selectedCertif.date}</p>
                </div>
                <button onClick={() => setSelectedCertif(null)} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all">✕</button>
              </div>

              <div className="p-4 md:p-8 bg-black/60 flex items-center justify-center max-h-[70vh] overflow-auto">
                <img 
                  src={selectedCertif.image} 
                  alt={selectedCertif.title} 
                  className="max-w-full max-h-[60vh] object-contain rounded-xl shadow-2xl border border-white/10"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1589330694653-aded6fac7718?auto=format&fit=crop&w=1200&q=80";
                  }}
                />
              </div>

              <div className="p-6 border-t border-white/10 bg-white/[0.02] flex flex-wrap justify-between items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedCertif.skills.map((s, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-gray-300">#{s}</span>
                  ))}
                </div>
                <a href={selectedCertif.image} target="_blank" rel="noreferrer" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all">
                  {t('certif_fullscreen')}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section className="pt-36 md:pt-44 pb-20 px-6 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        
        {/* TEXTE HERO CENTRÉ EN HAUT */}
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }} 
          className="flex flex-col items-center max-w-3xl"
        >
          <motion.div variants={fadeInUp} className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest">
            {t('available')}
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[0.95] tracking-tighter uppercase">
            {t('hero_title').split('&')[0]} <br /> 
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-[length:200%_200%]"
            >
              & {t('hero_title').split('&')[1]}
            </motion.span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-gray-400 text-base md:text-lg mb-8 leading-relaxed font-medium max-w-2xl">
            {t('hero_subtitle')}
          </motion.p>
        </motion.div>

        {/* COMPOSITION VISUELLE BAS : VORTEX PLUS À GAUCHE & PHOTO BIEN À DROITE */}
        <div className="relative w-full max-w-4xl h-[440px] md:h-[480px] flex items-center justify-center mt-2">
          
          {/* L'OBJET 3D (VORTEX BIEN À GAUCHE) */}
          <div className="absolute inset-0 w-full h-full z-0 flex items-center justify-center -translate-x-36 md:-translate-x-56">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 7]} />
              <ambientLight intensity={1.2} />
              <pointLight position={[10, 10, 10]} intensity={2.0} />
              <Suspense fallback={null}>
                <FloatingCurves />
                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
                  <CubeVortex />
                </Float>
              </Suspense>
            </Canvas>
          </div>

          {/* PHOTO EN CADRE (BIEN À DROITE) */}
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 w-64 md:w-72 h-80 md:h-96 translate-x-28 md:translate-x-44 rounded-3xl overflow-hidden border-2 border-blue-500/40 bg-gradient-to-b from-blue-950/30 to-black/90 shadow-[0_20px_50px_rgba(0,242,255,0.2)] backdrop-blur-sm group flex items-end justify-center"
          >
            <img 
              src={profile.avatar} 
              alt={profile.fullName} 
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-4 left-4 right-4 text-center z-20">
              <p className="text-xs font-black uppercase tracking-widest text-blue-400">{profile.fullName}</p>
              <p className="text-[10px] text-gray-400 font-medium">{profile.location}</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* --- VISION --- */}
      <section className="py-10 px-6 w-full max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="p-8 rounded-[2rem] bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-blue-400 mb-4 italic uppercase tracking-widest leading-tight">{t('vision_title')}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{t('vision_text')}</p>
        </motion.div>
      </section>

      {/* --- PROJETS --- */}
      <section id="projets" className="py-20 px-6 w-full max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 italic uppercase underline decoration-blue-500 underline-offset-8 tracking-tighter leading-tight">{t('nav_projects')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.15 }} className="group bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:border-blue-500/40 transition-all flex flex-col">
              <div className="h-[360px] bg-black/40 relative w-full overflow-hidden border-b border-white/5">
                <ARProjectCardPreview url={project.url} title={project.title} accentColor={project.accent} />
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: `#${project.accent}` }}>{project.category}</span>
                  <h3 className="text-2xl font-bold mt-1 mb-3 tracking-tighter leading-tight group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 mb-6 text-xs leading-relaxed min-h-[48px]">{project.description}</p>
                </div>
                <div>
                  <motion.a href={project.url} target="_blank" rel="noreferrer" whileHover={{ scale: 1.05 }} className="inline-flex items-center gap-2 mb-5 px-5 py-2 bg-white/10 text-white rounded-full font-bold text-[11px] hover:bg-white/20 transition-all uppercase tracking-widest">
                    🚀 {project.title === "Algolearn" ? "Repository" : "Live Demo"}
                  </motion.a>
                  <div className="flex flex-wrap gap-1.5">{project.tech.map(tech => <span key={tech} className="px-2.5 py-1 bg-white/5 rounded-md text-[9px] font-bold text-gray-400 uppercase tracking-wider">{tech}</span>)}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- SECTION COMPÉTENCES --- */}
      <section id="compétences" className="py-24 w-full bg-white/[0.01] border-y border-white/5 px-6 flex flex-col items-center">
        <div className="max-w-7xl w-full flex flex-col items-center text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tight relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-pink-500">
              {t('skills_section_title')}
            </span>
            <div className="h-[4px] w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full mt-2 mx-auto" />
          </h2>
          <p className="text-gray-500 text-xs md:text-sm font-medium uppercase tracking-widest mt-4 max-w-xl">
            {t('skills_section_subtitle')}
          </p>
        </div>

        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-black mb-8 italic text-blue-400 uppercase tracking-tighter flex items-center justify-center lg:justify-start gap-3">
              <span className="w-2 h-6 bg-blue-500 rounded-full inline-block" /> {t('stack_dev_title')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skills.dev.map(skill => (
                <SkillCircle key={skill.name} name={skill.name} percentage={skill.value} color={skill.color} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black mb-8 italic text-pink-500 uppercase tracking-tighter flex items-center justify-center lg:justify-start gap-3">
              <span className="w-2 h-6 bg-pink-500 rounded-full inline-block" /> {t('stack_design_title')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skills.design.map(skill => (
                <SkillCircle key={skill.name} name={skill.name} percentage={skill.value} color={skill.color} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION CERTIFICATIONS --- */}
      <section id="certifications" className="py-24 px-6 w-full max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black italic uppercase underline decoration-blue-500 underline-offset-8 tracking-tighter leading-tight">
            {t('certifications_title')}
          </h2>
          <p className="text-gray-400 text-xs uppercase tracking-widest mt-4">
            {t('certifications_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {certifications.map((cert, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.15 }}
              onClick={() => setSelectedCertif(cert)}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-6 flex flex-col justify-between hover:border-blue-500/50 hover:bg-white/[0.07] transition-all cursor-pointer group shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />

              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400">
                    {cert.issuer}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">{cert.date}</span>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors leading-tight">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-gray-400 mb-6">ID: {cert.id}</p>

                <div className="w-full h-40 bg-black/50 rounded-xl overflow-hidden border border-white/10 mb-6 relative flex items-center justify-center group-hover:border-blue-500/30 transition-all">
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1589330694653-aded6fac7718?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all flex items-center justify-center">
                    <span className="px-4 py-2 bg-blue-600/90 text-white rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                      {t('certif_view')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <div className="flex gap-1">
                  {cert.skills.slice(0, 2).map((s, i) => (
                    <span key={i} className="text-[9px] text-gray-400 font-medium bg-white/5 px-2 py-0.5 rounded">#{s}</span>
                  ))}
                </div>
                <span className="text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  {t('certif_see_more')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- PARCOURS --- */}
      <section id="parcours" className="py-20 px-6 w-full max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-16 italic uppercase underline decoration-blue-500 underline-offset-8 tracking-tighter leading-tight">{t('nav_path')}</h2>
        <div className="space-y-12 border-l-2 border-white/10 pl-10 w-full relative">
          {education.map((edu, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.3 }} className="relative group">
              <motion.div whileInView={{ scale: [1, 1.4, 1] }} transition={{ delay: i * 0.3 + 0.2 }} className="absolute -left-[51px] top-1 w-6 h-6 bg-[#050505] border-2 border-blue-500 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)] group-hover:bg-blue-600 transition-colors" />
              <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">{edu.date} — {edu.status}</span>
              <h3 className="text-2xl font-bold tracking-tighter mt-1 hover:text-blue-400">{edu.degree}</h3>
              <p className="text-gray-400 font-medium italic">{edu.school}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- CONTACT (INTÉGRATION WEB3FORMS) --- */}
      <section id="contact" className="py-20 px-6 w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <motion.form 
          onSubmit={handleSubmitContact}
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          className="flex-1 bg-white/5 p-8 md:p-12 rounded-[3rem] border border-white/10 backdrop-blur-sm space-y-6 w-full shadow-2xl"
        >
          {/* Honeypot Anti-Spam (masqué) */}
          <input type="checkbox" name="botcheck" style={{ display: 'none' }} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black text-gray-500 ml-4 tracking-widest">{t('label_name')}</label>
              <input 
                type="text" 
                name="name" 
                required 
                className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 focus:border-blue-500 outline-none transition-all placeholder:text-gray-700" 
                placeholder={t('placeholder_name')}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black text-gray-500 ml-4 tracking-widest">{t('label_email')}</label>
              <input 
                type="email" 
                name="email" 
                required 
                className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 focus:border-blue-500 outline-none transition-all placeholder:text-gray-700" 
                placeholder="votre@email.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black text-gray-500 ml-4 tracking-widest">Message</label>
            <textarea 
              name="message" 
              required 
              rows={5} 
              className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 focus:border-blue-500 outline-none transition-all placeholder:text-gray-700 resize-none" 
              placeholder="Votre message..."
            />
          </div>

          <button 
            type="submit" 
            disabled={formStatus.loading}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold rounded-2xl uppercase tracking-widest transition-all text-xs"
          >
            {formStatus.loading ? (t('sending') || 'Envoi...') : (t('send_btn') || 'Envoyer')}
          </button>

          {/* Feedback de soumission */}
          {formStatus.message && (
            <p className={`text-center text-xs font-bold mt-4 ${formStatus.success ? 'text-green-400' : 'text-red-400'}`}>
              {formStatus.message}
            </p>
          )}
        </motion.form>
      </section>

    </div>
  );
}