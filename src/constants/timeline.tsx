import { Bold } from '../components/Bold'
import { Language } from './translations'
import { TimelineStep } from '../features/Timeline'

export function getFormations(lang: Language): TimelineStep[] {
  if (lang === 'en') {
    return [
      {
        title: 'Software Engineering Degree',
        place: 'IMT Atlantique, Nantes, France',
        link: 'https://www.imt-atlantique.fr/fr/formation/ingenieur-apprentissage/ingenierie-logicielle',
        date: '2025 - 2028',
        body: (
          <>
            Work-study engineering degree (<Bold>currently 1st in class</Bold>). Deep specialization in{' '}
            <Bold>software architecture & quality</Bold>, <Bold>distributed systems</Bold>, <Bold>DevOps</Bold>,
            advanced algorithms, operating systems, and agile methodologies.
          </>
        ),
      },
      {
        title: 'Bachelor of Technology in Computer Science',
        place: 'Aix-Marseille University Institute of Technology, Arles',
        link: 'https://iut.univ-amu.fr/fr/formations/bachelor-universitaire-de-technologie/but-informatique/but-info-arles',
        date: '2022 - 2025',
        body: (
          <>
            Work-study Bachelor of Technology (<Bold>Valedictorian</Bold>). Acquisition of solid skills in{' '}
            <Bold>application development</Bold>, software design, databases, and IT project management.
          </>
        ),
      },
      {
        title: 'General Baccalaureate',
        place: 'Adam de Craponne High School',
        date: '2019 - 2022',
        link: 'https://www.site.ac-aix-marseille.fr/lyc-craponne/spip',
        body: (
          <>
            I obtained my general baccalaureate with majors in <Bold>Mathematics</Bold>, <Bold>Physics-Chemistry</Bold>,
            and <Bold>Earth & Life Sciences (SVT)</Bold>.
          </>
        ),
      },
    ]
  }

  return [
    {
      title: 'Ingénieur Logiciel',
      place: 'IMT Atlantique, Nantes',
      link: 'https://www.imt-atlantique.fr/fr/formation/ingenieur-apprentissage/ingenierie-logicielle',
      date: '2025 - 2028',
      body: (
        <>
          Formation d'ingénieur en alternance (<Bold>actuellement 1er de la promotion</Bold>). Spécialisation
          approfondie en <Bold>architecture, qualité logicielle</Bold>, <Bold>systèmes distribués</Bold>,{' '}
          <Bold>DevOps</Bold>, algorithmique avancée, systèmes d'exploitation et méthodologies agiles.
        </>
      ),
    },
    {
      title: 'BUT Informatique',
      place: "IUT d'Aix-Marseille, site d'Arles",
      link: 'https://iut.univ-amu.fr/fr/formations/bachelor-universitaire-de-technologie/but-informatique/but-info-arles',
      date: '2022 - 2025',
      body: (
        <>
          Bachelor Universitaire de Technologie en alternance (<Bold>Major de promotion</Bold>). Acquisition de
          compétences solides en <Bold>développement d'applications</Bold>, conception logicielle, bases de données et
          gestion de projets informatiques.
        </>
      ),
    },
    {
      title: 'Baccalauréat Général',
      place: 'Lycée Adam de Craponne',
      date: '2019 - 2022',
      link: 'https://www.site.ac-aix-marseille.fr/lyc-craponne/spip',
      body: (
        <>
          J'ai obtenu mon baccalauréat général avec les spécialités <Bold>Mathématiques</Bold>,
          <Bold> Physique-Chimie</Bold> et <Bold>Sciences de la Vie et de la Terre (SVT)</Bold>.
        </>
      ),
    },
  ]
}

export function getExperiences(lang: Language): TimelineStep[] {
  if (lang === 'en') {
    return [
      {
        title: 'IT Architect Apprentice',
        place: 'Covéa, Le Mans, France',
        link: 'https://www.covea.com/fr',
        date: '2025 - 2028',
        body: (
          <>
            As an <Bold>IT Architect & Designer</Bold> at Covéa, I participate in the architecture and design of{' '}
            <Bold>complex large-scale information systems</Bold>. I ensure end-to-end <Bold>coordination</Bold> of
            technical tasks, validation of deliverables, and <Bold>project management</Bold>, particularly regarding
            budgeting. I also perform <Bold>Tier-2 technical support</Bold> and{' '}
            <Bold>infrastructure & cost analyses</Bold> to guide strategic decisions.
          </>
        ),
      },
      {
        title: 'Web Developer Apprentice',
        place: 'Dev-id, Marseille, France',
        link: 'https://www.dev-id.fr',
        date: '2024 - 2025',
        body: (
          <>
            I worked as a work-study developer, participating in the design and development of web applications, as well
            as maintaining existing systems. I mainly focused and specialized in{' '}
            <span className="text-nowrap">
              <Bold>back-end</Bold>
            </span>{' '}
            development (server-side).
          </>
        ),
      },
      {
        title: 'Web Developer Intern',
        place: 'Dev-id, Marseille, France',
        link: 'https://www.dev-id.fr',
        date: '2024',
        body: (
          <>
            During my internship at Dev-id Marseille, I contributed to developing{' '}
            <span className="text-nowrap">back-end</span> features for various <Bold>web projects</Bold>, collaborating
            closely with the development <Bold>team</Bold>.
          </>
        ),
      },
      {
        title: 'Seasonal Receptionist',
        place: 'Mallemort Municipal Pool',
        link: 'https://www.mallemortdeprovence.com/fr/culture-sport-et-loisirs/piscine-69',
        date: '2019',
        body: (
          <>
            I held a receptionist position during the summer season, responsible for <Bold>customer reception</Bold> and{' '}
            <Bold>locker management</Bold>.
          </>
        ),
      },
    ]
  }

  return [
    {
      title: 'Alternance Concepteur SI',
      place: 'Covéa, Le Mans',
      link: 'https://www.covea.com/fr',
      date: '2025 - 2028',
      body: (
        <>
          En tant que <Bold>Concepteur SI</Bold> chez Covéa, je participe à l'architecture et la conception de
          <Bold> systèmes d'information complexes à grande échelle</Bold>. J'assure la <Bold>coordination </Bold>
          de tâches de bout en bout, la validation des livrables ainsi que le <Bold>pilotage de projets</Bold>,
          notamment sur le volet budgétaire. Je réalise également du <Bold>support technique de niveau 2 </Bold>
          et des <Bold>analyses d'infrastructure et de coûts</Bold> pour guider les décisions stratégiques.
        </>
      ),
    },
    {
      title: 'Alternance Développeur Web',
      place: 'Dev-id, Marseille',
      link: 'https://www.dev-id.fr',
      date: '2024 - 2025',
      body: (
        <>
          J'ai travaillé en alternance en tant que développeur, participant à la conception et au développement
          d'applications web, ainsi qu'à la maintenance de projets existants. J'ai principalement travaillé et me suis
          spécialisé sur le développement d'applications{' '}
          <span className="text-nowrap">
            <Bold>back-end</Bold>
          </span>{' '}
          (côté serveur).
        </>
      ),
    },
    {
      title: 'Stage Développeur Web',
      place: 'Dev-id, Marseille',
      link: 'https://www.dev-id.fr',
      date: '2024',
      body: (
        <>
          Lors de mon stage chez Dev-id Marseille, j'ai contribué au développement de fonctionnalités{' '}
          <span className="text-nowrap">back-end</span> pour divers <Bold>projets web</Bold>, en collaborant avec{' '}
          <Bold>l'équipe</Bold> de développement.
        </>
      ),
    },
    {
      title: "Agent d'accueil",
      place: 'Piscine municipale de Mallemort',
      link: 'https://www.mallemortdeprovence.com/fr/culture-sport-et-loisirs/piscine-69',
      date: '2019',
      body: (
        <>
          J'ai occupé un poste d'agent d'accueil durant l'été, où j'étais responsable de{' '}
          <Bold>l'accueil des clients</Bold> et de la <Bold>gestion des casiers</Bold>.
        </>
      ),
    },
  ]
}

export const formations = getFormations('fr')
export const experiences = getExperiences('fr')
