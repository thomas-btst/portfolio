import { PropsWithChildren, useState } from 'react'
import { IconButton } from '../components/IconButton'
import { Title } from '../components/Title'
import { Separator } from '../components/Separator'
import { Bold } from '../components/Bold'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faQuoteLeft, faQuoteRight, faFileLines } from '@fortawesome/free-solid-svg-icons'
import { useTranslation } from 'react-i18next'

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
  const { t } = useTranslation()

  if (!show) {
    return (
      <button
        type="button"
        className="hover:underline cursor-pointer inline"
        title={t('presentation.showMore')}
        onClick={() => setShow(true)}
      >
        <Bold>
          <span className="mx-1 text-purple-500">[...]</span>
        </Bold>
      </button>
    )
  }

  return (
    <span
      role="button"
      tabIndex={0}
      className="hover:underline cursor-pointer inline"
      title={t('presentation.showLess')}
      onClick={() => setShow(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setShow(false)
        }
      }}
    >
      {children}
    </span>
  )
}

function Citation({ author, role, pdfLink, children }: CitationProps) {
  const { t } = useTranslation()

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
            {t('presentation.pdfLetter')} ({author})
          </IconButton>
        </div>
      )}
    </div>
  )
}

export function Presentation() {
  const { t, i18n } = useTranslation()
  const isEn = i18n.language.startsWith('en')

  return (
    <div className="flex flex-col space-y-10">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Title>{t('presentation.welcome')}</Title>
          <div className="text-gray-900 dark:text-gray-100 text-xl italic hidden sm:block">-</div>
          <div className="text-gray-800 dark:text-gray-200 text-lg italic">{t('presentation.welcomeSub')}</div>
        </div>

        <div className="relative space-y-6">
          {isEn ? (
            <>
              <Paragraph>
                Welcome to my portfolio! I am <Bold>Thomas BATISTA</Bold>, a software engineering student at{' '}
                <Bold>IMT Atlantique</Bold> in Nantes and an apprentice at <Bold>Covéa Group</Bold> as an{' '}
                <Bold>IT Architect</Bold>. Graduated with a <Bold>Bachelor of Technology in Computer Science</Bold>{' '}
                (Valedictorian), I am passionate about software architecture, distributed systems, development, and new
                technologies.
              </Paragraph>
              <Paragraph>
                My passion for logic and complex problem-solving led me towards <Bold>Information Systems</Bold> design
                and architecture, optimization, and <Bold>back-end</Bold> development. Furthermore, I am deeply
                interested in distributed systems, DevOps, and agile methodologies. Currently pursuing my engineering
                degree, I am actively seeking an <Bold>internship abroad of 3 to 5 months</Bold> between{' '}
                <Bold>May and September 2027</Bold> to enrich my international experience.
              </Paragraph>
            </>
          ) : (
            <>
              <Paragraph>
                Bienvenue sur mon portfolio ! Je suis <Bold>Thomas BATISTA</Bold>, étudiant ingénieur logiciel à l'
                <Bold>IMT Atlantique</Bold> de Nantes et en alternance au sein du groupe <Bold>Covéa</Bold> en tant que{' '}
                <Bold>Concepteur SI</Bold>. Diplômé du <Bold>BUT Informatique</Bold> (Major de promotion), je suis
                passionné par l'architecture logicielle, les systèmes distribués, le développement et les nouvelles
                technologies.
              </Paragraph>
              <Paragraph>
                Ma passion pour la logique et la résolution de problèmes complexes m'a orienté vers la conception et
                l'architecture de <Bold>systèmes d'information</Bold>, l'optimisation et le développement{' '}
                <Bold>back-end</Bold>. Par ailleurs, je m'intéresse de près aux systèmes distribués, au DevOps et aux
                méthodologies agiles. Actuellement dans mon cursus d'ingénieur, je suis activement à la recherche d'un{' '}
                <Bold>stage à l'étranger de 3 à 5 mois</Bold> entre <Bold>mai et septembre 2027</Bold> pour enrichir mon
                parcours international.
              </Paragraph>
            </>
          )}
          <Separator />
          <h2 className="text-lg font-bold">{t('presentation.recommendations')}</h2>

          {isEn ? (
            <>
              <Citation
                author="GOUVARY Elise"
                role={t('presentation.coveaRole')}
                pdfLink="/lettre_de_recommandation_covea.pdf"
              >
                I am an IT Application Manager at Covéa and have been Thomas's apprenticeship manager since September
                2025.{' '}
                <CitationMore>
                  I entrust him with very varied IT tasks requiring technical, coordination, management skills, and good
                  functional understanding. Thomas is able to handle many topics in parallel, is very autonomous, and
                  always shows great motivation regardless of the assigned tasks. His output meets our needs well and is
                  of high quality because he digs deep into issues.
                </CitationMore>{' '}
                I highly recommend his profile; he will integrate easily thanks to his sociable nature and reliability.
              </Citation>

              <Citation
                author="LESCOULIE Julien"
                role={t('presentation.devidRole')}
                pdfLink="/lettre_de_recommandation_devid.pdf"
              >
                It is with great pleasure that I highly recommend Thomas for your company.{' '}
                <CitationMore>
                  Having had the privilege of supervising his previous internships and work-study programs at Dev-id, I
                  can attest to his commitment and solid technical skills in the tech stack he worked with us. Thomas
                  was a valuable asset to our web development team at Dev-id. He demonstrated a particular interest in
                  back-end web development. He invested significant time in deepening his knowledge and skills in this
                  field. Thomas quickly mastered new programming languages and tools, allowing him to contribute
                  significantly to several key projects at Dev-id. His methodical approach and attention to detail are
                  reflected in the quality of the code he produces. In addition to his technical skills, he has
                  excellent teamwork abilities. He was always collaborative and willing to share knowledge with
                  colleagues, strengthening our team spirit.
                </CitationMore>{' '}
                Thomas is a reliable, honest, and motivated person.
              </Citation>
            </>
          ) : (
            <>
              <Citation
                author="GOUVARY Elise"
                role={t('presentation.coveaRole')}
                pdfLink="/lettre_de_recommandation_covea.pdf"
              >
                Je suis responsable d’applications informatiques chez Covéa et je suis la tutrice d’alternance de Thomas
                depuis septembre 2025.{' '}
                <CitationMore>
                  Je lui confie des travaux informatiques très variés, nécessitant des compétences techniques, de
                  coordination, de pilotage, ainsi qu’une bonne compréhension fonctionnelle. Thomas est capable de
                  traiter beaucoup de sujets en parallèle, il me montre toujours une grande motivation quelles que
                  soient les tâches confiées. Ses productions répondent bien à nos besoins, elles sont de qualité, car
                  il sait bien creuser les problématiques.
                </CitationMore>{' '}
                Je recommande vivement son profil, il saura s’intégrer grâce à son caractère sociable et son sérieux.
              </Citation>

              <Citation
                author="LESCOULIE Julien"
                role={t('presentation.devidRole')}
                pdfLink="/lettre_de_recommandation_devid.pdf"
              >
                C'est avec grand plaisir que je vous recommande vivement Thomas au sein votre entreprise.{' '}
                <CitationMore>
                  Ayant eu le privilège de superviser ses précédents stages et alternances chez Dev-id, je peux attester
                  de son engagement et d’un bon niveau technique dans les technologies (stack) sur lesquels il a eu
                  l’opportunité de se former chez nous. Thomas a donc été un atout précieux pour notre équipe de
                  développement web chez Dev-id. il a démontré un intérêt particulier pour le développement lié aux
                  technologies web back-end. Il a invested un temps important dans l'approfondissement de ses
                  connaissances et de ses compétences dans ce domaine. Thomas a rapidement assimilé de nouveaux langages
                  de programmation et de nouveaux outils, ce qui lui a permis de contribuer de manière significative à
                  plusieurs projets clés chez Dev-id. Son approche méthodique et son souci du détail se reflètent dans
                  la qualité du code qu'il produit. En plus de ses compétences techniques il possède d'excellentes
                  appétences pour le travail en équipe. Il a toujours été collaboratif et disposé à partager ses
                  connaissances avec ses collègues, ce qui a renforcé l'esprit d'équipe au sein de notre organisation.
                </CitationMore>{' '}
                Thomas est une personne fiable, honnête et motivée.
              </Citation>
            </>
          )}

          <div className="absolute h-full w-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 -top-8 -left-8" />
          <div className="absolute h-full w-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 -top-8 -right-8" />
        </div>
      </div>
      <IconButton to="/projects">{t('presentation.explore')}</IconButton>
    </div>
  )
}
