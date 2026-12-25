export const projects = [
  {
    id: 1,
    title: 'Forkina',
    subtitle: 'Gestion académique · 2025',
    description: 'Plateforme de projets étudiants avec quatre modules d\'IA : évaluation des contributions par analyse des commits, quiz générés par LLM, affectation des équipes et prédiction des retards. Connexion par JWT, OAuth et reconnaissance faciale.',
    categories: ['ia', 'web'],
    technologies: ['React', 'Node.js', 'MongoDB', 'Flask', 'Docker'],
    featured: true
  },
  {
    id: 2,
    title: 'VitaVerda',
    subtitle: 'Suivi santé · 2025',
    description: 'Suivi des signes vitaux avec tableau de bord, rapports PDF, export CSV et API sécurisée. Une IA analyse la voix pour prédire le bien-être.',
    categories: ['ia', 'web'],
    technologies: ['Laravel', 'Tailwind', 'Flask', 'MySQL'],
    featured: true
  },
  {
    id: 3,
    title: 'WISE : rapports carbone',
    subtitle: 'Plateforme WISE · NST Groupe · 2026',
    description: 'Refonte UI/UX responsive, génération automatique des rapports Word et PDF et module d\'IA générative qui rédige interprétations et recommandations.',
    categories: ['ia', 'web'],
    technologies: ['Angular', 'Spring Boot', 'FastAPI', 'Llama 3.2', 'QLoRA'],
    featured: true
  },
  {
    id: 4,
    title: 'Ontology Explorer',
    subtitle: 'Ontologie médicale · 2025',
    description: 'Exploration d\'une ontologie médicale avec un assistant qui traduit des questions en français en requêtes SPARQL, corrigées automatiquement.',
    categories: ['ia'],
    technologies: ['Laravel', 'FastAPI', 'Gemini', 'SPARQL'],
    featured: false
  },
  {
    id: 5,
    title: 'Forkina Microservices',
    subtitle: 'Microservices · 2025',
    description: 'Architecture en microservices avec Eureka, API Gateway sécurisée par Keycloak et déploiement Docker Compose. Réalisation du service de gestion des tâches.',
    categories: ['web', 'devops'],
    technologies: ['Spring Cloud', 'Keycloak', 'Docker', 'React'],
    featured: false
  },
  {
    id: 6,
    title: 'Kaddem',
    subtitle: 'CI/CD · 2025',
    description: 'Chaîne complète : builds et tests automatisés avec Jenkins, qualité avec SonarQube, livraison sur Nexus et supervision Prometheus et Grafana.',
    categories: ['devops'],
    technologies: ['Jenkins', 'SonarQube', 'Nexus', 'Grafana'],
    featured: false
  },
  {
    id: 7,
    title: 'Étudiants à risque',
    subtitle: 'Machine Learning · 2025',
    description: 'Modèle prédictif (Logistic Regression, Random Forest, CatBoost) déployé dans une application Flask qui génère des alertes en temps réel.',
    categories: ['ia'],
    technologies: ['Python', 'Scikit-learn', 'CatBoost', 'Flask'],
    featured: false
  },
  {
    id: 8,
    title: 'TwinStore',
    subtitle: 'E-commerce · 2025',
    description: 'Boutique en ligne responsive de vêtements et accessoires : produits, panier, catégories, newsletter et authentification.',
    categories: ['web'],
    technologies: ['Angular', 'TypeScript', 'Bootstrap'],
    featured: false
  },
  {
    id: 9,
    title: 'E-City',
    subtitle: 'Multi-plateforme · 2024',
    description: 'Services urbains (santé, transport, parking, tourisme) sur desktop, mobile et web, avec QR code, paiement en ligne et notifications SMS et e-mail.',
    categories: ['mobile', 'web'],
    technologies: ['Symfony', 'JavaFX', 'FlutterFlow', 'Stripe', 'Twilio'],
    featured: true
  }
];

export const filterOptions = [
  { id: 'all', label: 'Tous' },
  { id: 'ia', label: 'Intelligence artificielle' },
  { id: 'web', label: 'Web' },
  { id: 'devops', label: 'DevOps' },
  { id: 'mobile', label: 'Multi-plateforme' }
];
