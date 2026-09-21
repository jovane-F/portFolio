import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector'; // 1. Import du détecteur

const resources = {
  fr: {
    translation: {
      available: "Disponible pour nouveaux projets",
      hero_title: "DEVELOPPEUR FULL STACK & 3D",
      hero_subtitle: "Expertise hybride en Génie Logiciel et Design Graphique. Créateur de l'écosystème VinTerrorAR.",
      nav_projects: "Projets",
      nav_skills: "Compétences",
      nav_path: "Parcours",
      nav_certifications: "Certifications",
      contact: "Contact",
      vision_title: "VISION PROFESSIONNELLE",
      vision_text: "Étudiant en LICENCE(niveau 3) Génie Logiciel passionné par l'alliance du code et du design visuel. Mon expertise s'étend du développement logiciel à l'intégration de la réalité augmentée. Fort de mes compétences en administration système et en conception 3D, j'accompagne les entreprises dans leur transformation digitale.",
      icsc_title: "Finaliste ICSC 2025",
      icsc: "compétition internationale de codage",
      icsc_desc: "Expertise en algorithmique validée à l'international.",
      javaScript: "certificat javaScript",
      project_vinterror_desc: "Promotion des vins locaux camerounais via la RA. Projet innovant alliant marketing et tech.",
      project_algolean_desc: "Application éditrice de pseudo-code pour faciliter l'apprentissage de l'algorithmique.",
      edu_iucL: "License en genie logiciel",
      edu_iuc: "BTS en Génie logiciel",
      edu_epfa: "Secrétariat bureautique et infographie",
      profile_role: "Designer Graphique & Étudiant IT",
      phone_label: "Téléphone",
      location_label: "Localisation",
      contact_title: "Contactez-",
      contact_me: "moi",
      contact_subtitle: "Prêt pour un nouveau projet ou juste pour dire bonjour ?",
      label_name: "Nom",
      label_email: "Email",
      label_message: "Message",
      placeholder_msg: "Décrivez votre idée...",
      send_btn: "Envoyer le Message",
      
      status_in_progress: "En cours",
      status_completed: "Terminé",
      qr_scan_preview: "⚡ Scanner l'aperçu",
      qr_scan_desc: "Scannez pour tester directement le projet sur votre smartphone.",
      skills_section_title: "Compétences & Écosystème",
      skills_section_subtitle: "Mes piliers d'ingénierie logicielle et de création graphique numérique",
      stack_dev_title: "Architecture & Code",
      stack_design_title: "Design & Infographie",
      project_femme_lilac_desc: "Plateforme web moderne responsive optimisée pour l'expérience utilisateur et l'accessibilité.",
      connect_title: "⚡ Connectons-nous",
      connect_desc: "Disponible pour vos opportunités en développement logiciel et design d'interface.",
      placeholder_name: "Votre nom...",
      placeholder_email: "Votre adresse email...",

      certifications_title: "Certifications & Accréditations",
      certifications_subtitle: "Validation officielle de mes compétences techniques et théoriques",
      certif_official: "Certification Officielle",
      certif_view: "🔍 Visualiser le certificat",
      certif_see_more: "Voir →",
      certif_fullscreen: "Ouvrir en Plein Écran"
    }
  },
  en: {
    translation: {
      available: "Available for new projects",
      hero_title: "FULL STACK DEVELOPER & 3D",
      hero_subtitle: "Hybrid expertise in Software Engineering and Graphic Design. Creator of the VinTerrorAR ecosystem.",
      nav_projects: "Projects",
      nav_skills: "Skills",
      nav_path: "Experience",
      nav_certifications: "Certifications",
      contact: "Contact",
      vision_title: "PROFESSIONAL VISION",
      vision_text: "Software Engineering student passionate about combining code and visual design. My expertise ranges from software development to augmented reality integration. With skills in system administration and 3D design, I support companies in their digital transformation.",
      icsc_title: "ICSC 2025 Finalist",
      icsc: "international computer science competition",
      icsc_desc: "International level expertise in algorithms.",
      javaScript: "javaScript certification",
      project_vinterror_desc: "Promotion of local Cameroonian wines through AR. Innovative project blending marketing and tech.",
      project_algolean_desc: "Pseudo-code editor application to facilitate learning algorithms.",
      edu_iucL: "License in Software Engineering",
      edu_iuc: "BTS in Software Engineering",
      edu_epfa: "Office Secretariat and Computer Graphics",
      profile_role: "Graphic Designer & IT Student",
      phone_label: "Phone",
      location_label: "Location",
      contact_title: "Contact ",
      contact_me: "me",
      contact_subtitle: "Ready for a new project or just to say hi?",
      label_name: "Name",
      label_email: "Email",
      label_message: "Message",
      placeholder_msg: "Describe your idea...",
     send_btn: "Send Message",
      
      status_in_progress: "In progress",
      status_completed: "Completed",
      qr_scan_preview: "⚡ Scan preview",
      qr_scan_desc: "Scan to test the project directly on your smartphone.",
      skills_section_title: "Skills & Ecosystem",
      skills_section_subtitle: "My software engineering pillars and digital graphic design core strengths",
      stack_dev_title: "Architecture & Code",
      stack_design_title: "Design & Graphics",
      project_femme_lilac_desc: "Modern responsive web platform optimized for user experience and accessibility.",
      connect_title: "⚡ Let's Connect",
      connect_desc: "Available for your opportunities in software development and interface design.",
      placeholder_name: "Your name...",
      placeholder_email: "Your email address...",

      certifications_title: "Certifications & Credentials",
      certifications_subtitle: "Official validation of my technical and theoretical skills",
      certif_official: "Official Certification",
      certif_view: "🔍 View Certificate",
      certif_see_more: "View →",
      certif_fullscreen: "Open Fullscreen"
    }
  },
  de: {
    translation: {
      available: "Verfügbar für neue Projekte",
      hero_title: "FULL STACK ENTWICKLER & 3D",
      hero_subtitle: "Hybride Expertise in Software Engineering und Grafikdesign. Schöpfer des VinTerrorAR-Ökosystems.",
      nav_projects: "Projekte",
      nav_skills: "Fähigkeiten",
      nav_path: "Werdegang",
      nav_certifications: "Zertifikate",
      contact: "Kontakt",
      vision_title: "PROFESSIONELLE VISION",
      vision_text: "Student der Softwaretechnik mit einer Leidenschaft für die Kombination von Code und visuellem Design. Meine Expertise reicht von der Softwareentwicklung bis zur Integration von Augmented Reality. Mit Kenntnissen in Systemadministration und 3D-Design unterstütze ich Unternehmen bei ihrer digitalen Transformation.",
      icsc_title: "ICSC 2025 Finalist",
      icsc_desc: "International anerkannte Expertise in Algorithmik.",
      icsc: "international computer science competition(icsc)",
      javaScript: "javaScript-Zertifikat",
      project_vinterror_desc: "Förderung lokaler kamerunischer Weine durch AR. Innovatives Projekt, das Marketing und Tech verbindet.",
      project_algolean_desc: "Pseudo-Code-Editor-Anwendung zur Erleichterung des Erlernens von Algorithmen.",
      edu_iucL: "Lizenz in Softwareentwicklung",
      edu_iuc: "BTS in Softwareentwicklung",
      edu_epfa: "Bürosekretariat und Computergrafik",
      profile_role: "Grafikdesigner & IT-Student",
      phone_label: "Telefon",
      location_label: "Standort",
      contact_title: "Kontaktiere ",
      contact_me: "mich",
      contact_subtitle: "Bereit für ein neues Projekt oder einfach mal Hallo sagen?",
      label_name: "Name",
      label_email: "E-Mail",
      label_message: "Nachricht",
      placeholder_msg: "Beschreiben Sie Ihre Idee...",
      send_btn: "Nachricht senden",
      
      status_in_progress: "In Bearbeitung",
      status_completed: "Abgeschlossen",
      qr_scan_preview: "⚡ Vorschau scannen",
      qr_scan_desc: "Scannen, um das Projekt direkt auf Ihrem Smartphone zu testen.",
      skills_section_title: "Fähigkeiten & Ökosystem",
      skills_section_subtitle: "Meine Säulen der Softwareentwicklung und des digitalen Grafikdesigns",
      stack_dev_title: "Architektur & Code",
      stack_design_title: "Design & Grafik",
      project_femme_lilac_desc: "Moderne, responsive Webplattform, optimiert für Benutzerfreundlichkeit und Barrierefreiheit.",
      connect_title: "⚡ Vernetzen wir uns",
      connect_desc: "Verfügbar für Ihre Aufgaben in der Softwareentwicklung und im Interface-Design.",
      placeholder_name: "Ihr Name...",
      placeholder_email: "Ihre E-Mail-Adresse...",

      certifications_title: "Zertifizierungen & Nachweise",
      certifications_subtitle: "Offizielle Bestätigung meiner technischen und theoretischen Fähigkeiten",
      certif_official: "Offizielle Zertifizierung",
      certif_view: "🔍 Zertifikat anzeigen",
      certif_see_more: "Ansehen →",
      certif_fullscreen: "Vollbild öffnen"
    }
  }
};

i18n
  .use(LanguageDetector) // 2. Activer le détecteur de langue du navigateur
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "fr", // Langue par défaut si la langue du navigateur n'est pas gérée (ex: espagnol)
    detection: {
      order: ['navigator', 'htmlTag', 'cookie', 'localStorage'],
      caches: ['localStorage'] // Mémorise le choix du visiteur s'il clique sur un bouton de langue
    },
    interpolation: { escapeValue: false }
  });

export default i18n;