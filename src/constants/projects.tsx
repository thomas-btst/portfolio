import { CompetenceKey } from './competences'
import { TechnologyKey } from './technologies'

import flipSkateshopPicture from '../assets/projects/flip_skateshop/picture.png'
import astriaShellPicture from '../assets/projects/astria_shell/picture.png'
import drinkyPicture from '../assets/projects/drinky/picture.png'
import openglPicture from '../assets/projects/opengl/picture.png'
import bookstorePicture from '../assets/projects/bookstore/picture.png'
import petitPrincePicture from '../assets/projects/petit_prince/picture.jpg'
import { List, Title } from '../components/ProjectComponents'
import { Bold } from '../components/Bold'

interface ProjectValue {
  id: string
  name: string
  competencies: CompetenceKey[]
  technologies: TechnologyKey[]
  dates?: {
    begin: Date
    end?: Date | false
  }
  favorite?: boolean
  link?: string
  githubLink?: string
  picture?: string
  description: string
  page: JSX.Element
}

export interface ProjectType {
  id: string
  name: string
  competencies: Set<CompetenceKey>
  technologies: Set<TechnologyKey>
  dates?: {
    begin: Date
    end?: Date | false
  }
  favorite?: boolean
  link?: string
  githubLink?: string
  picture?: string
  description: string
  page: JSX.Element
}
export function formatProjectDates(dates?: { begin: Date; end?: Date | false }): string | null {
  if (!dates) return null

  const formatSingle = (date: Date) => {
    const monthStr = date.toLocaleDateString('fr-FR', { month: 'long' })
    const capitalizedMonth = monthStr.charAt(0).toUpperCase() + monthStr.slice(1)
    return `${capitalizedMonth} ${date.getFullYear()}`
  }

  if (dates.end === false) {
    return `Depuis ${formatSingle(dates.begin)}`
  }

  if (dates.end instanceof Date) {
    return `${formatSingle(dates.begin)} — ${formatSingle(dates.end)}`
  }

  return formatSingle(dates.begin)
}

export const projects = new Array<ProjectValue>(
  {
    id: 'opengl',
    name: 'Demonstrateur pédagogique OpenGL',
    competencies: [1, 2],
    technologies: ['opengl', 'cpp', 'git'],
    dates: {
      begin: new Date(2024, 0),
    },
    picture: openglPicture,
    githubLink: 'https://github.com/thomas-btst/opengl-3d-demonstrator',
    description:
      "Démonstrateur pédagogique et interactif 3D développé en C++17 avec OpenGL 3.3 (Core Profile), Dear ImGui, GLFW et GLM. Il illustre pas à pas les 5 étapes clés de la synthèse d'images 3D (Wireframe, Remplissage, Normales via Geometry Shader, Modèle d'illumination de Phong et Textures UV).",
    page: (
      <div>
        <Title>Décomposition pédagogique en 5 étapes clés de rendu 3D :</Title>
        <List>
          <span>
            <Bold>1. Structure Fil de fer (Wireframe Mesh) :</Bold> Chargement des sommets et affichage du maillage
            triangulaire composant l'objet 3D.
          </span>
          <span>
            <Bold>2. Remplissage des Triangles (Flat Shading) :</Bold> Remplissage des primitives géométriques avec une
            couleur unie sans calcul de normales ni de lumière.
          </span>
          <span>
            <Bold>3. Calcul & Affichage des Normales (Geometry Shader) :</Bold> Génération et visualisation vectorielle
            des normales de surface en temps réel via un Geometry Shader GLSL dédié.
          </span>
          <span>
            <Bold>4. Modèle d'Éclairage Dynamique (Phong) :</Bold> Calcul de l'illumination réaliste (composantes
            Ambiante, Diffuse et Spéculaire) avec position du soleil et propriétés de réflectance ajustables.
          </span>
          <span>
            <Bold>5. Placage de Textures (UV Mapping) :</Bold> Application de textures 2D sur les coordonnées UV du
            maillage 3D.
          </span>
        </List>
        <Title>Fonctionnalités & Interface GUI :</Title>
        <List>
          <span>
            <Bold>Chargement de Modèles .OBJ & Primitives Procédurales :</Bold> Import de fichiers 3D (Dragon, Bunny,
            Axe, Possum...) et génération procédurale de primitives (Sphère, Cube, Cylindre, Cône).
          </span>
          <span>
            <Bold>Interface Graphique Interactive Dear ImGui :</Bold> Contrôle en temps réel des paramètres de lumière
            (position du soleil, couleurs), des matériaux (brillance spéculaire) et basculement dynamique entre les 5
            étapes pédagogiques.
          </span>
          <span>
            <Bold>Caméra Orbitale Intelligente :</Bold> Caméra 3D interactive avec rotation orbitale fluide à la souris
            et zoom ciblé sur l'objet.
          </span>
        </List>
        <Title>Technologies utilisées :</Title>
        <List>
          <span>
            <Bold>Langage & API Graphique :</Bold> C++17, OpenGL 3.3 (Core Profile)
          </span>
          <span>
            <Bold>Bibliothèques & Tooling :</Bold> Dear ImGui (GUI), GLFW 3.3 (Fenêtrage/Événements), GLM (Mathématiques
            3D), stb_image, glad, CMake
          </span>
          <span>
            <Bold>Pipeline GLSL :</Bold> Multi-shaders (Vertex Shader, Geometry Shader, Fragment Shader)
          </span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            <Bold>Approche Pédagogique :</Bold> Isoler chaque étape du pipeline de rendu pour permettre la compréhension
            visuelle et intuitive des mathématiques de la 3D.
          </span>
          <span>
            <Bold>Gestion du GPU :</Bold> Manipulation directe des buffers VBO/VAO/EBO, compilation des shaders GLSL et
            gestion du pipeline graphique moderne.
          </span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Programmation graphique moderne en C++17 et OpenGL 3.3 Core Profile</span>
          <span>Écriture de Shaders GLSL avancés (Vertex, Geometry et Fragment Shaders)</span>
          <span>Intégration d'une GUI d'inspection en temps réel avec Dear ImGui et gestion de caméra orbitale</span>
          <span>
            Mathématiques 3D : Matrices de projection/vue/modèle, calculs de normales et modèles d'illumination de Phong
          </span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <List>
          <span>
            Création d'un Geometry Shader GLSL spécifique pour extraire et afficher visuellement les lignes de normales
            à la surface du maillage
          </span>
          <span>Gestion des transformations matricielles pour la caméra orbitale interactive</span>
          <span>Optimisation des allocations de mémoire GPU et du passage de données entre CPU et GPU</span>
        </List>
        <Title>Bilan et Perspectives :</Title>
        Ce projet a constitué une excellente base pour maîtriser les fondements de la synthèse d'images 3D et de la
        programmation graphique bas niveau en C++.
      </div>
    ),
  },
  {
    id: 'petit_prince',
    name: 'Petit prince',
    competencies: [1, 3],
    technologies: ['ionic', 'typescript', 'git'],
    dates: {
      begin: new Date(2024, 2),
    },
    picture: petitPrincePicture,
    description:
      'Ce projet consistait à développer une application mobile avec Ionic et TypeScript permettant aux parents d’élèves d’une école d’accéder à diverses informations liées à l’établissement.',
    page: (
      <div>
        <Title>Intègre des fonctionnalités clés telles que :</Title>
        <List>
          <span>Authentification sécurisée des utilisateurs</span>

          <span>Consultation des informations générales de l’école</span>

          <span>Suivi des activités et de l’agenda scolaire</span>

          <span>Accès aux coordonnées de l’établissement et aux moyens de contact</span>

          <span>Visualisation de photos de l’école et des enfants</span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            Définition des besoins : Recueil des attentes des utilisateurs finaux (parents, enseignants, administration)
          </span>

          <span>
            Conception de l’architecture : Utilisation d’Ionic pour le développement cross-platform et Firebase pour la
            gestion de l’authentification et des données
          </span>

          <span>
            Implémentation des fonctionnalités : Développement des interfaces utilisateur et des services backend
          </span>

          <span>
            Tests et validation : Vérification de la sécurité, des performances et de l’expérience utilisateur
          </span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Développement d’applications mobiles avec Ionic et TypeScript</span>

          <span>Intégration de l’authentification et la gestion des données</span>

          <span>Gestion des états et de la navigation dans une application mobile</span>

          <span>Expérience en design d’interface utilisateur (UI/UX) adaptée aux parents</span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <List>
          <span>Mise en place d’une authentification sécurisée et fluide</span>

          <span>Gestion des permissions et de l’accès aux données sensibles</span>

          <span>Optimisation de l’affichage des médias (photos et contenu dynamique)</span>

          <span>Adaptation de l’application pour différentes tailles d’écrans et plateformes</span>
        </List>
        <Title>Bilan et Perspectives :</Title>
        Cette application a été une opportunité pour me familiariser avec le développement mobile hybride et les bonnes
        pratiques en matière de sécurité des données. Une évolution envisageable serait d’ajouter des fonctionnalités
        interactives comme une messagerie intégrée entre parents et enseignants ou des notifications push pour les
        événements importants.
      </div>
    ),
  },
  {
    id: 'bookstore',
    name: 'Bookstore',
    competencies: [1, 5],
    technologies: ['laravel', 'php', 'sql', 'tailwind', 'docker', 'git'],
    dates: {
      begin: new Date(2024, 4),
    },
    picture: bookstorePicture,
    description: 'Ce projet consistait à développer un site web de vente en ligne de livres en utilisant Laravel.',
    page: (
      <div>
        <Title>L'objectif était de proposer une plateforme permettant aux utilisateurs de :</Title>
        <List>
          <span>S'inscrire et se connecter via une authentification sécurisée</span>

          <span>Parcourir et rechercher des livres selon différentes catégories</span>

          <span>Ajouter des livres à leur panier et passer commande</span>

          <span>Consulter l’historique des commandes et gérer leur profil</span>

          <span>
            Une interface d'administration a également été mise en place pour permettre la gestion des utilisateurs, des
            commandes et du catalogue de livres.
          </span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            Définition des besoins : Recensement des fonctionnalités essentielles pour les clients et les
            administrateurs
          </span>

          <span>
            Conception de la base de données : Structuration des tables (utilisateurs, produits, commandes, etc.)
          </span>

          <span>
            Développement des fonctionnalités : Mise en place de l'authentification, gestion des produits et des
            commandes
          </span>

          <span>Tests et validation : Vérification du bon fonctionnement de la plateforme et correction des bugs</span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Développement web avec Laravel et gestion du MVC</span>

          <span>Implémentation d’un système d’authentification sécurisé</span>

          <span>Création et gestion d’une base de données relationnelle avec MySQL</span>

          <span>Développement d’un tableau de bord administrateur pour la gestion des contenus</span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <span>Gestion des relations entre les différentes entités de la base de données</span>
        <span>Sécurisation des transactions et des données utilisateurs</span>
        <span>Optimisation des performances du site pour un chargement rapide</span>
        <span>Mise en place des paiements en ligne (si applicable)</span>
        <Title>Bilan et Perspectives :</Title>
        Ce projet m’a permis de renforcer mes compétences en développement backend avec Laravel et en conception de
        bases de données. Une amélioration future pourrait inclure l'intégration d'un module de paiement en ligne et
        l'optimisation SEO pour améliorer la visibilité du site.
      </div>
    ),
  },
  {
    id: 'flip_skateshop',
    name: 'Flip Skateshop',
    competencies: [1, 2, 3, 4, 5, 6],
    technologies: [
      'spring-boot',
      'kotlin',
      'react',
      'typescript',
      'docker',
      'minio',
      'mongodb',
      'stripe',
      'tailwind',
      'git',
    ],
    dates: {
      begin: new Date(2024, 10),
      end: new Date(2025, 1),
    },
    favorite: true,
    githubLink: 'https://github.com/thomas-btst/flip_frontend',
    picture: flipSkateshopPicture,
    description:
      'Flip Skateshop est une plateforme e-commerce full-stack moderne composée d’un backend réactif (Spring Boot 3, Kotlin Coroutines, WebFlux, MongoDB, MinIO) et d’un frontend React (TypeScript, Vite, TailwindCSS, Stripe, TanStack Query).',
    page: (
      <div>
        <Title>Fonctionnalités & Architecture globale :</Title>
        <List>
          <span>
            <Bold>Backend réactif hautement performant :</Bold> Architecture 100% non-bloquante sous Spring Boot 3 &
            Kotlin (WebFlux, Coroutines), base de données réactive MongoDB et stockage d'objets S3-compatible MinIO.
          </span>
          <span>
            <Bold>Sécurité & Authentification JWT :</Bold> Système de jetons d'accès stateless et refresh tokens
            tournants, validation par email, réinitialisation de mot de passe sécurisée, contrôle d'accès basé sur les
            rôles (RBAC <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">ROLE_USER</code> /{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">ROLE_ADMIN</code>) et protection
            contre le brute-force via Resilience4j (Rate Limiting).
          </span>
          <span>
            <Bold>Commandes, Facturation & Paiement Stripe :</Bold> Intégration de l'API Stripe Checkout & Stripe
            Elements, suivi du cycle de vie des commandes (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">PENDING</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">PAID</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">SHIPPED</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">DELIVERED</code>), génération
            dynamique de factures HTML/PDF avec Thymeleaf et envoi automatique d'emails de confirmation
            (JavaMailSender).
          </span>
          <span>
            <Bold>Frontend e-commerce & Back-Office administrateur :</Bold> Single-Page Application React 18 /
            TypeScript stylisée avec TailwindCSS, gestion de données serveur via TanStack Query, catalogue dynamique
            (recherche et filtres multi-critères), et tableau de bord administrateur avec graphiques financiers
            interactifs (Recharts).
          </span>
        </List>
        <Title>Technologies utilisées :</Title>
        <List>
          <span>
            <Bold>Backend :</Bold> Kotlin 2.0, Spring Boot 3 (WebFlux, Coroutines), Spring Security JWT, Resilience4j
          </span>
          <span>
            <Bold>Frontend :</Bold> React 18, TypeScript, Vite, TailwindCSS, TanStack Query, Framer Motion, Recharts
          </span>
          <span>
            <Bold>Stockage & Données :</Bold> MongoDB Reactive, MinIO S3 Object Storage
          </span>
          <span>
            <Bold>Paiement & Services :</Bold> Stripe API & Elements, JavaMailSender, Thymeleaf PDF, Docker & Docker
            Compose
          </span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            <Bold>Conception réactive :</Bold> Traitement synchrone minimal pour garantir un haut débit et une
            réactivité maximale sur les requêtes à forte charge.
          </span>
          <span>
            <Bold>Séparation nette des responsabilités :</Bold> Architecture découplée avec une API REST documentée et
            un frontend autonome.
          </span>
          <span>
            <Bold>Gestion complète du cycle de vie e-commerce :</Bold> De la découverte du produit jusqu'à la livraison
            et la génération automatisée de factures.
          </span>
          <span>
            <Bold>Seeder de données réelles :</Bold> Intégration de JavaFaker pour peupler dynamiquement la base de
            données lors des démonstrations.
          </span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Maîtrise du paradigme réactif (Reactive Streams, Spring WebFlux) et des Coroutines Kotlin</span>
          <span>Intégration d'un système de paiement sécurisé en production avec Webhooks & Stripe Elements</span>
          <span>
            Mise en place d'un stockage d'objets Cloud S3 (MinIO) et de la génération dynamique de documents PDF
          </span>
          <span>Développement d'interfaces d'administration avec métriques financières et visuels graphiques</span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <List>
          <span>
            Gestion des états asynchrones et non-bloquants entre MongoDB Reactive, Spring Security et les Coroutines
          </span>
          <span>
            Synchronisation des événements de paiement Stripe avec le changement d'état des commandes et la délivrance
            des factures
          </span>
          <span>Gestion du cache et réconciliation d'état frontend/backend via TanStack Query</span>
        </List>
        <Title>Bilan et Perspectives :</Title>
        Flip Skateshop constitue une démonstration complète d'une application e-commerce d'entreprise moderne et
        évolutive. Le projet permet de mettre en valeur une maîtrise globale de l'écosystème full-stack, de la sécurité
        jusqu'au déploiement conteneurisé sous Docker.
      </div>
    ),
  },
  {
    id: 'drinky',
    name: 'Drinky',
    competencies: [1, 3],
    technologies: ['javascript', 'sass', 'git'],
    dates: {
      begin: new Date(2023, 8),
    },
    link: 'https://drinky.thomas-batista.fr',
    picture: drinkyPicture,
    description:
      'Drinky est un site web permettant de visualiser et rechercher des recettes de boissons en utilisant l’API gratuite TheCocktailDB. Les utilisateurs peuvent effectuer des recherches par nom ou par catégorie.',
    page: (
      <div>
        <Title>Technologies utilisées :</Title>
        <List>
          <span>JavaScript (sans framework)</span>

          <span>Bootstrap pour le design</span>

          <span>TheCocktailDB pour l’accès aux recettes</span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            Exploration de l’API TheCocktailDB : Comprendre les endpoints disponibles et structurer les requêtes
          </span>

          <span>
            Développement de l’interface utilisateur : Utilisation de Bootstrap pour une mise en page responsive
          </span>

          <span>Implémentation des fonctionnalités de recherche : Création d’un champ de recherche dynamique</span>

          <span>Affichage des résultats : Présentation des cocktails avec images et instructions</span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Manipulation des APIs REST en JavaScript</span>

          <span>Dynamisation du DOM avec JavaScript pur</span>

          <span>Utilisation de Bootstrap pour styliser une interface rapidement</span>

          <span>Gestion des requêtes asynchrones avec fetch()</span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <List>
          <span>Compréhension du fonctionnement des promesses et de fetch()</span>

          <span>Structuration du code sans framework</span>

          <span>Affichage fluide et mise en page responsive</span>
        </List>
        <Title>Bilan et Perspectives :</Title>
        Drinky a été mon premier projet en JavaScript, ce qui m’a permis d’apprendre les bases de la manipulation du DOM
        et des appels API. Pour améliorer le projet, je pourrais intégrer un filtrage plus avancé, ajouter un système de
        favoris ou encore le refondre avec un framework comme React.
      </div>
    ),
  },
  {
    id: 'astria_shell',
    name: 'Astria Shell',
    competencies: [1, 2, 3],
    technologies: ['gtk', 'bash', 'typescript', 'sass', 'git', 'nix'],
    dates: {
      begin: new Date(2023, 10),
      end: false,
    },
    favorite: true,
    picture: astriaShellPicture,
    githubLink: 'https://github.com/thomas-btst/astria-shell',
    description:
      'Astria Shell est un shell de bureau élégant et modulaire pour compositeurs Wayland (Hyprland, Niri, Mango), développé avec AGS (Astal) v2, GTK4, TypeScript et SCSS, packagé avec Nix Flakes.',
    page: (
      <div>
        <Title>
          Ce projet personnel a pour objectif de concevoir un environnement de bureau modulaire, réactif et hautement
          personnalisable sous Linux :
        </Title>
        <List>
          <span>
            <Bold>Barre de statut dynamique :</Bold> Détection automatique du compositeur (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">XDG_CURRENT_DESKTOP</code> pour
            Hyprland, Niri, Mango), gestionnaires d'espaces de travail isolés par écran, Quick Menu interactif (Audio,
            Wi-Fi, Bluetooth, Batterie, System Tray SNI) et horloge.
          </span>
          <span>
            <Bold>Centre de notifications & OSD réactifs :</Bold> Système de notifications intégré basé sur{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">AstalNotifd</code> (prise en compte du
            mode plein écran, animations fluides) et indicateurs à l'écran (OSD) interactifs pour le volume et la
            luminosité.
          </span>
          <span>
            <Bold>Menu de session (Power Menu) & Daemons d'arrière-plan :</Bold> Overlay plein écran avec navigation
            clavier complète (flèches et raccourcis Vim{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">h/j/k/l</code>), accompagné de daemons
            autonomes (surveillance batterie, gestion automatique de luminosité, pause média MPRIS automatique sur
            changement de sortie audio, inhibiteur de veille).
          </span>
          <span>
            <Bold>Architecture & Déploiement Nix :</Bold> Architecture TypeScript/GTK4 avec stylisme SCSS modulaire
            (thèmes Sombre, Clair, Nordic) et packaging reproductible via Nix Flakes & Home Manager.
          </span>
        </List>
        <Title>Technologies utilisées :</Title>
        <List>
          <span>
            <Bold>Framework GUI :</Bold> AGS v2 (Aylur's GTK Shell / Astal) & GTK4
          </span>
          <span>
            <Bold>Langages & Stylisme :</Bold> TypeScript / TSX & SCSS modulaire
          </span>
          <span>
            <Bold>Packaging & Environnement :</Bold> Nix Flakes (multi-architecture x86_64 / aarch64) & Home Manager
          </span>
          <span>
            <Bold>Services & IPC :</Bold> D-Bus, MPRIS, WirePlumber, NetworkManager, Bluez
          </span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            <Bold>Abstractions multi-compositeurs :</Bold> Conception d'une couche d'abstraction unifiée capable
            d'interagir nativement avec l'IPC de Hyprland, Niri et Mango.
          </span>
          <span>
            <Bold>Architecture événementielle :</Bold> Utilisation des signaux GObject et D-Bus pour réagir en temps
            réel aux événements système sans scrutation (polling).
          </span>
          <span>
            <Bold>Expérience utilisateur soignée :</Bold> Intégration de raccourcis clavier ergonomiques (Vim-bindings)
            et d'animations fluides pour le menu de session et le centre de notifications.
          </span>
          <span>
            <Bold>Reproductibilité :</Bold> Déclaration de la configuration système et utilisateur sous forme de Nix
            Flake pour un déploiement déterministe.
          </span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Maîtrise des composants graphiques GTK4 et du framework Astal (AGS v2) en TypeScript</span>
          <span>Programmation système et intégration avec les protocoles Wayland et bus D-Bus</span>
          <span>Création de daemons autonomes en arrière-plan pour la gestion d'énergie et le contrôle média</span>
          <span>Packaging et gestion de configuration déclarative avec Nix Flakes</span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <List>
          <span>
            Gestion de la rétrocompatibilité et du comportement différencié selon le compositeur Wayland actif
          </span>
          <span>
            Synchronisation des états audio D-Bus et mise en pause automatique lors du débranchement de récepteurs audio
          </span>
          <span>Adaptation de l'exclusivité d'affichage et du layout lors des basculements en mode plein écran</span>
        </List>
        <Title>Bilan et Perspectives :</Title>
        Astria Shell est devenu un composant central de mon workflow quotidien sous Linux. Le projet continue d'évoluer
        avec l'ajout de nouveaux modules, l'optimisation continue des performances et une intégration encore plus
        poussée dans l'écosystème NixOS.
      </div>
    ),
  },
  {
    id: 'hometrustd',
    name: 'HomeTrust Daemon',
    competencies: [1, 2, 3],
    technologies: ['go', 'nix', 'bash', 'git'],
    dates: {
      begin: new Date(2026, 7),
      end: false,
    },
    favorite: true,
    githubLink: 'https://github.com/thomas-btst/hometrustd',
    description:
      "HomeTrust Daemon est un daemon Linux écrit en Go qui surveille la connectivité réseau via NetworkManager (D-Bus système) et gère l'inhibition automatique de mise en veille (D-Bus session) selon les réseaux Wi-Fi de confiance.",
    page: (
      <div>
        <Title>
          Ce projet système a pour objectif de sécuriser et automatiser la gestion de la mise en veille des machines
          Linux :
        </Title>
        <List>
          <span>
            <Bold>Surveillance réseau NetworkManager :</Bold> Connexion au bus D-Bus système (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">dbus.ConnectSystemBus</code>) pour
            écouter en temps réel l'état des interfaces réseau et valider les BSSIDs des réseaux Wi-Fi de confiance.
          </span>
          <span>
            <Bold>Inhibition automatique de la mise en veille :</Bold> Interconnexion avec le bus D-Bus session (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">dbus.ConnectSessionBus</code>) pour
            poser ou lever automatiquement des verrous d'inhibition de mise en veille lors des déplacements de la
            machine.
          </span>
          <span>
            <Bold>CLI & Journalisation structurée :</Bold> Interface en ligne de commande développée avec Cobra (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">spf13/cobra</code>) et émission de
            logs structurés haute performance via{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">log/slog</code>.
          </span>
          <span>
            <Bold>Packaging NixOS :</Bold> Création d'un paquet Nix réutilisable (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">package.nix</code> via{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">buildGoModule</code>) pour un
            déploiement déclaratif sur NixOS.
          </span>
        </List>
        <Title>Technologies utilisées :</Title>
        <List>
          <span>
            <Bold>Langage & Runtime :</Bold> Go (Golang)
          </span>
          <span>
            <Bold>Communication inter-processus :</Bold> D-Bus (System Bus & Session Bus via{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">godbus/dbus</code>)
          </span>
          <span>
            <Bold>Services & Framework CLI :</Bold> NetworkManager, Cobra CLI (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">spf13/cobra</code>),{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">log/slog</code>
          </span>
          <span>
            <Bold>Packaging :</Bold> Nix (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">package.nix</code>)
          </span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            <Bold>Programmation système événementielle :</Bold> Écoute directe des signaux D-Bus sans polling passif
            afin de préserver les ressources processeur et la batterie.
          </span>
          <span>
            <Bold>Robustesse & Traitement d'erreurs :</Bold> Fermeture propre des connexions D-Bus, gestion du contexte
            d'exécution et validation des paramètres réseau.
          </span>
          <span>
            <Bold>Architecture modulaire :</Bold> Découpage propre entre le moniteur réseau, l'inhibiteur de mise en
            veille et la boucle principale du daemon.
          </span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Développement de daemons et services d'arrière-plan système sous Linux en Go</span>
          <span>Maîtrise du protocole D-Bus (bus système et bus session) avec Go</span>
          <span>Création d'interfaces en ligne de commande paramétrables et ergonomiques</span>
          <span>Gestion de la configuration déclarative Nix pour les modules Go</span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <List>
          <span>
            Interfaçage simultané avec le bus D-Bus système (NetworkManager) et le bus session (freedesktop
            ScreenSaver/Power)
          </span>
          <span>Gestion des déconnexions réseau inopinées et réinitialisation propre des états d'inhibition</span>
        </List>
        <Title>Bilan et Perspectives :</Title>
        HomeTrust Daemon est un composant léger et efficace utilisé quotidiennement pour automatiser la sécurité et le
        verrouillage système selon l'environnement réseau.
      </div>
    ),
  },
  {
    id: 'go_std_http_framework',
    name: 'Go Std HTTP Framework',
    competencies: [1, 2, 5],
    technologies: ['go', 'docker', 'git'],
    dates: {
      begin: new Date(2026, 7),
      end: false,
    },
    favorite: true,
    githubLink: 'https://github.com/thomas-btst/go-std-http-framework',
    description:
      'Un framework HTTP léger, performant et sans dépendance de routeur externe pour Go, construit sur la bibliothèque standard (net/http Go 1.22+), avec validation DTO, pipeline de middleware et Clean Architecture.',
    page: (
      <div>
        <Title>
          Ce projet de framework a pour objectif d'offrir une expérience de développement moderne tout en s'appuyant à
          100% sur le routeur natif Go :
        </Title>
        <List>
          <span>
            <Bold>Routeur Natif Go 1.22+ & Method Helpers :</Bold> Exploitation des patterns dynamiques de{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">net/http.ServeMux</code> avec helpers
            de routage fluides (<code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">GET</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">POST</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">PUT</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">DELETE</code>) et sous-routeurs
            groupés.
          </span>
          <span>
            <Bold>Pipeline de Middleware à 2 Niveaux :</Bold> Support séparé des middlewares globaux (Logging structuré{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">log/slog</code>, CORS configurable,
            interception centralisée d'erreurs) et des middlewares spécifiques par route.
          </span>
          <span>
            <Bold>Contexte Ergonomique & Validation DTO :</Bold>{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">web.Context</code> encapsulant les
            requêtes avec décodage JSON, extraction typée des paramètres d'URL et validation automatique des structures
            via <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">go-playground/validator</code>.
          </span>
          <span>
            <Bold>Arrêt Propre (Graceful Shutdown) & Clean Architecture :</Bold> Serveur HTTP encapsulé interceptant les
            signaux OS (<code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">SIGINT/SIGTERM</code>)
            pour une fermeture propre, accompagné d'une architecture en couches (Handlers, Services avec hachage{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">bcrypt</code>, Repositories).
          </span>
        </List>
        <Title>Technologies utilisées :</Title>
        <List>
          <span>
            <Bold>Langage & Standard Lib :</Bold> Go 1.22+ (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">net/http</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">log/slog</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">context</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">sync</code>)
          </span>
          <span>
            <Bold>Validation & Sécurité :</Bold>{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">go-playground/validator/v10</code>,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">golang.org/x/crypto/bcrypt</code>
          </span>
          <span>
            <Bold>Architecture :</Bold> Clean Architecture (Domain, DTOs, Handlers, Middlewares, Services, Repositories)
          </span>
        </List>
        <Title>Analyse et Démarche :</Title>
        <List>
          <span>
            <Bold>Zéro dépendance de routage externe :</Bold> Démontrer la puissance et la réactivité des nouvelles
            fonctionnalités de routage de la bibliothèque standard Go.
          </span>
          <span>
            <Bold>Performance et lisibilité :</Bold> Conception d'une API intuitive sans sacrifier la légèreté et les
            performances d'exécution de Go.
          </span>
          <span>
            <Bold>Template de référence :</Bold> Structuration en packages réutilisables permettant d'initier rapidement
            de nouvelles APIs REST prêtes pour la production.
          </span>
        </List>
        <Title>Montée en Compétence :</Title>
        <List>
          <span>Conception de frameworks HTTP réutilisables en Go</span>
          <span>
            Maîtrise des paquets récents de la bibliothèque standard Go (
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">net/http</code> Go 1.22+,{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">log/slog</code>)
          </span>
          <span>Implémentation de pipelines de middleware et de gestionnaires d'erreurs réutilisables</span>
          <span>Application des principes de Clean Architecture en Go</span>
        </List>
        <Title>Difficultés Rencontrées :</Title>
        <List>
          <span>
            Conception d'une abstraction{' '}
            <code className="text-sm bg-purple-100 dark:bg-zinc-800 px-1 rounded">web.Context</code> fluide n'impactant
            pas les performances du serveur
          </span>
          <span>
            Chaînage propre des middlewares sans générer d'allocations mémoire superflues sur le tas (heap allocations)
          </span>
        </List>
        <Title>Bilan et Perspectives :</Title>
        Ce projet sert de template de référence pour mes développements d'APIs REST légères en Go, garantissant une
        architecture propre et des temps de réponse ultra-rapides.
      </div>
    ),
  },
)
  .map(({ competencies, technologies, ...props }) => ({
    ...props,
    competencies: new Set(competencies),
    technologies: new Set(technologies),
  }))
  .sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0))
