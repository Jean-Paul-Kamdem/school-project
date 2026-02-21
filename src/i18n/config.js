// src/i18n/config.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        schools: "Schools",
        about: "About",
        contact: "Contact",
        login: "Login",
        register: "Register",
        dashboard: "Dashboard"
      },
      hero: {
        title: "Your Guide to Higher Education in Cameroon",
        subtitle: "Find the perfect university or job opportunity after your GCE/BAC",
        cta: "Explore Schools"
      },
      features: {
        universities: "Universities",
        departments: "Departments",
        jobOpportunities: "Job Opportunities"
      },
      auth: {
        email: "Email Address",
        password: "Password",
        confirmPassword: "Confirm Password",
        fullName: "Full Name",
        phone: "Phone Number",
        userType: "User Type",
        student: "Student",
        jobSeeker: "Job Seeker",
        university: "University",
        loginBtn: "Sign In",
        registerBtn: "Create Account",
        noAccount: "Don't have an account?",
        hasAccount: "Already have an account?"
      },
      schools: {
        public: "Public",
        private: "Private",
        filterByType: "Filter by Type",
        filterByRegion: "Filter by Region",
        search: "Search schools...",
        viewDetails: "View Details",
        departments: "Departments",
        facilities: "Facilities",
        tuition: "Tuition Fees",
        deadline: "Registration Deadline",
        allRegions: "All Regions",
        showingResults: "Showing {{count}} of {{total}} universities"
      },
      contact: {
        title: "Contact Us",
        getInTouch: "Get in Touch",
        yourName: "Your Name",
        yourEmail: "Your Email",
        yourMessage: "Your Message",
        sendMessage: "Send Message",
        contactInfo: "Contact Information",
        address: "Address",
        phone: "Phone",
        email: "Email",
        businessHours: "Business Hours",
        mondayFriday: "Monday - Friday",
        saturday: "Saturday",
        sunday: "Sunday"
      },
      about: {
        title: "About CamEdu Guide",
        subtitle: "Your gateway to higher education opportunities in Cameroon",
        missionTitle: "Our Mission",
        missionText1: "CamEdu Guide is dedicated to providing comprehensive information about higher education institutions in Cameroon. We aim to bridge the gap between students and universities, making the process of choosing and applying to tertiary education transparent and accessible.",
        missionText2: "Our platform serves students from all regions of Cameroon, offering detailed profiles of public and private universities, polytechnics, and specialized institutes. We believe that every Cameroonian student deserves access to quality education that matches their aspirations and potential.",
        featuresTitle: "What We Offer",
        universityDatabase: "University Database",
        universityDatabaseDesc: "Comprehensive profiles of Cameroonian universities, including programs, admission requirements, and campus information.",
        admissionGuidance: "Admission Guidance",
        admissionGuidanceDesc: "Step-by-step guidance through the Cameroonian university admission process, including GCE results and entrance exams.",
        communitySupport: "Community Support",
        communitySupportDesc: "Connect with current students and alumni from Cameroonian universities for advice and insights.",
        educationSystemTitle: "Understanding Cameroon's Education System",
        higherEducationStructure: "Higher Education Structure",
        publicUniversities: "Public Universities (State-owned)",
        privateUniversities: "Private Universities",
        polytechnics: "Polytechnics and Technical Institutes",
        specializedSchools: "Specialized Schools (Medicine, Engineering, etc.)",
        admissionRequirements: "Admission Requirements",
        gceAdvanced: "GCE Advanced Level certificates",
        baccalaureate: "Baccalauréat or equivalent",
        entranceExams: "Entrance examinations for competitive programs",
        languageProficiency: "Language proficiency (English/French)",
        journeyTitle: "Start Your Educational Journey",
        journeyText: "Discover the perfect university for your future in Cameroon.",
        exploreBtn: "Explore Universities"
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        schools: "Écoles",
        about: "À Propos",
        contact: "Contact",
        login: "Connexion",
        register: "S'inscrire",
        dashboard: "Tableau de bord"
      },
      hero: {
        title: "Votre Guide pour l'Enseignement Supérieur au Cameroun",
        subtitle: "Trouvez l'université parfaite ou l'opportunité d'emploi après votre GCE/BAC",
        cta: "Explorer les Écoles"
      },
      features: {
        universities: "Universités",
        departments: "Départements",
        jobOpportunities: "Opportunités d'Emploi"
      },
      auth: {
        email: "Adresse Email",
        password: "Mot de Passe",
        confirmPassword: "Confirmer le Mot de Passe",
        fullName: "Nom Complet",
        phone: "Numéro de Téléphone",
        userType: "Type d'Utilisateur",
        student: "Étudiant",
        jobSeeker: "Chercheur d'Emploi",
        university: "Université",
        loginBtn: "Se Connecter",
        registerBtn: "Créer un Compte",
        noAccount: "Vous n'avez pas de compte?",
        hasAccount: "Vous avez déjà un compte?"
      },
      schools: {
        public: "Public",
        private: "Privé",
        filterByType: "Filtrer par Type",
        filterByRegion: "Filtrer par Région",
        search: "Rechercher des écoles...",
        viewDetails: "Voir les Détails",
        departments: "Départements",
        facilities: "Installations",
        tuition: "Frais de Scolarité",
        deadline: "Date Limite d'Inscription",
        allRegions: "Toutes les Régions",
        showingResults: "Affichage de {{count}} sur {{total}} universités"
      },
      contact: {
        title: "Contactez-nous",
        getInTouch: "Entrer en Contact",
        yourName: "Votre Nom",
        yourEmail: "Votre Email",
        yourMessage: "Votre Message",
        sendMessage: "Envoyer le Message",
        contactInfo: "Informations de Contact",
        address: "Adresse",
        phone: "Téléphone",
        email: "Email",
        businessHours: "Heures d'Ouverture",
        mondayFriday: "Lundi - Vendredi",
        saturday: "Samedi",
        sunday: "Dimanche"
      },
      about: {
        title: "À Propos de CamEdu Guide",
        subtitle: "Votre passerelle vers les opportunités d'enseignement supérieur au Cameroun",
        missionTitle: "Notre Mission",
        missionText1: "CamEdu Guide se consacre à fournir des informations complètes sur les établissements d'enseignement supérieur au Cameroun. Nous visons à combler le fossé entre les étudiants et les universités, rendant le processus de choix et de candidature à l'enseignement tertiaire transparent et accessible.",
        missionText2: "Notre plateforme sert les étudiants de toutes les régions du Cameroun, offrant des profils détaillés des universités publiques et privées, des polytechniques et des instituts spécialisés. Nous croyons que chaque étudiant camerounais mérite un accès à une éducation de qualité qui correspond à ses aspirations et à son potentiel.",
        featuresTitle: "Ce Que Nous Offrons",
        universityDatabase: "Base de Données Universitaire",
        universityDatabaseDesc: "Profils complets des universités camerounaises, incluant les programmes, les exigences d'admission et les informations sur le campus.",
        admissionGuidance: "Guidance d'Admission",
        admissionGuidanceDesc: "Guidance étape par étape à travers le processus d'admission universitaire camerounais, incluant les résultats GCE et les examens d'entrée.",
        communitySupport: "Soutien Communautaire",
        communitySupportDesc: "Connectez-vous avec les étudiants actuels et les anciens des universités camerounaises pour des conseils et des insights.",
        educationSystemTitle: "Comprendre le Système Éducatif du Cameroun",
        higherEducationStructure: "Structure de l'Enseignement Supérieur",
        publicUniversities: "Universités Publiques (État)",
        privateUniversities: "Universités Privées",
        polytechnics: "Polytechniques et Instituts Techniques",
        specializedSchools: "Écoles Spécialisées (Médecine, Ingénierie, etc.)",
        admissionRequirements: "Exigences d'Admission",
        gceAdvanced: "Certificats GCE Advanced Level",
        baccalaureate: "Baccalauréat ou équivalent",
        entranceExams: "Examens d'entrée pour les programmes compétitifs",
        languageProficiency: "Maîtrise linguistique (Anglais/Français)",
        journeyTitle: "Commencez Votre Parcours Éducatif",
        journeyText: "Découvrez l'université parfaite pour votre avenir au Cameroun.",
        exploreBtn: "Explorer les Universités"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;