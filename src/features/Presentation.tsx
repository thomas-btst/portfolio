import { PropsWithChildren, useState } from 'react'
import { IconButton } from '../components/IconButton'
import { Title } from '../components/Title'
import { Separator } from '../components/Separator'
import { Bold } from '../components/Bold'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faQuoteLeft, faQuoteRight, faFileLines } from '@fortawesome/free-solid-svg-icons'

function Paragraph({ children }: PropsWithChildren) {
  return (
    <motion.div
      className="text-justify indent-12"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

type CitationProps = PropsWithChildren<{
  author: string
  role: string
  pdfLink?: string
}>

function CitationMore({ children }: PropsWithChildren) {
  const [show, setShow] = useState(false)
  return (
    <button
      className="hover:underline text-justify"
      title={show ? 'Afficher moins' : 'Afficher plus'}
      onClick={() => setShow(!show)}
    >
      {show ? (
        children
      ) : (
        <Bold>
          <span className="mx-1 text-purple-500">[...]</span>
        </Bold>
      )}
    </button>
  )
}

function Citation({ author, role, pdfLink, children }: CitationProps) {
  return (
    <div className="space-y-2">
      <Paragraph>
        <FontAwesomeIcon icon={faQuoteLeft} className="mr-2" />
        {children}
        <span className="whitespace-nowrap">
          &nbsp;
          <FontAwesomeIcon icon={faQuoteRight} className="ml-1 mr-2" />
        </span>
        <Bold>{author}</Bold>
        <span className="text-lg mx-3 font-bold">-</span>
        <span className="text-base text-gray-700 dark:text-gray-300">{role}</span>
      </Paragraph>
      {pdfLink && (
        <div className="flex justify-end pt-1">
          <IconButton to={pdfLink} target="_blank" icon={faFileLines}>
            Lettre PDF ({author})
          </IconButton>
        </div>
      )}
    </div>
  )
}

export function Presentation() {
  return (
    <div className="flex flex-col space-y-10">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Title>Bienvenue !</Title>
          <div className="text-gray-900 dark:text-gray-100 text-xl italic hidden sm:block">-</div>
          <div className="text-gray-800 dark:text-gray-200 text-lg italic">
            Rigoureux. Passionné. Professionnel. Explorez mon portfolio.
          </div>
        </div>

        <div className="relative space-y-6">
          <Paragraph>
            Bienvenue sur mon portfolio ! Je suis <Bold>Thomas BATISTA</Bold>, étudiant ingénieur logiciel à l'
            <Bold>IMT Atlantique</Bold> de Nantes et en alternance au sein du groupe <Bold>Covéa</Bold> en tant que{' '}
            <Bold>Concepteur SI</Bold>. Diplômé du <Bold>BUT Informatique</Bold> (Major de promotion), je suis passionné
            par l'architecture logicielle, les systèmes distribués, le développement et les nouvelles technologies.
          </Paragraph>
          <Paragraph>
            Ma passion pour la logique et la résolution de problèmes complexes m'a orienté vers la conception et
            l'architecture de <Bold>systèmes d'information</Bold>, l'optimisation et le développement{' '}
            <Bold>back-end</Bold>. Par ailleurs, je m'intéresse de près aux systèmes distribués, au DevOps et aux
            méthodologies agiles. Actuellement dans mon cursus d'ingénieur, je suis activement à la recherche d'un{' '}
            <Bold>stage à l'étranger de 3 à 5 mois</Bold> entre <Bold>mai et septembre 2027</Bold> pour enrichir mon
            parcours international.
          </Paragraph>
          <Separator />
          <h2 className="text-lg font-bold">Recommandations</h2>

          <Citation
            author="GOUVARY Elise"
            role="Tutrice d'alternance chez Covéa"
            pdfLink="/lettre_de_recommandation_covea.pdf"
          >
            Je suis responsable d’applications informatiques chez Covéa et je suis la tutrice d’alternance de Thomas
            depuis septembre 2025.{' '}
            <CitationMore>
              Je lui confie des travaux informatiques très variés, nécessitant des compétences techniques, de
              coordination, de pilotage, ainsi qu’une bonne compréhension fonctionnelle. Thomas est capable de traiter
              beaucoup de sujets en parallèle, il est très autonome et montre toujours une grande motivation quelles que
              soient les tâches confiées. Ses productions répondent bien à nos besoins, elles sont de qualité, car il
              sait bien creuser les problématiques.
            </CitationMore>{' '}
            Je recommande vivement son profil, il saura s’intégrer grâce à son caractère sociable et son sérieux.
          </Citation>

          <Citation author="LESCOULIE Julien" role="CEO de Dev-id" pdfLink="/lettre_de_recommandation_devid.pdf">
            C'est avec grand plaisir que je vous recommande vivement Thomas au sein votre entreprise.{' '}
            <CitationMore>
              Ayant eu le privilège de superviser ses précédents stages et alternances chez Dev-id, je peux attester de
              son engagement et d’un bon niveau technique dans les technologies (stack) sur lesquels il a eu
              l’opportunité de se former chez nous. Thomas a donc été un atout précieux pour notre équipe de
              développement web chez Dev-id. il a démontré un intérêt particulier pour le développement lié aux
              technologies web back-end. Il a investi un temps important dans l'approfondissement de ses connaissances
              et de ses compétences dans ce domaine. Thomas a rapidement assimilé de nouveaux langages de programmation
              et de nouveaux outils, ce qui lui a permis de contribuer de manière significative à plusieurs projets clés
              chez Dev-id. Son approche méthodique et son souci du détail se reflètent dans la qualité du code qu'il
              produit. En plus de ses compétences techniques il possède d'excellentes appétences pour le travail en
              équipe. Il a toujours été collaboratif et disposé à partager ses connaissances avec ses collègues, ce qui
              a renforcé l'esprit d'équipe au sein de notre organisation.
            </CitationMore>{' '}
            Thomas est une personne fiable, honnête et motivée.
          </Citation>

          <div className="absolute h-full w-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 -top-8 -left-8" />
          <div className="absolute h-full w-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 -top-8 -right-8" />
        </div>
      </div>
      <IconButton to="/projects">Explorer mes projets</IconButton>
    </div>
  )
}
