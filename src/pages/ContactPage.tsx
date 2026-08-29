import { faEnvelope, faFlag, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { motion } from 'framer-motion'
import { Title } from '../components/Title'
import { ContactForm } from '../features/contact/ContactForm'
import { ContactItem } from '../features/contact/ContactItem'

export function ContactPage() {
  return (
    <section className="container mx-auto flex flex-col mt-4 max-w-5xl px-4 pb-12">
      <div className="flex flex-col items-center text-center space-y-5 mb-5">
        <Title>Me contacter</Title>
        <p className="text-gray-800 dark:text-gray-200 text-lg italic max-w-lg pt-2">
          Une opportunité, un projet ou une question ? N'hésitez pas à me contacter.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
        <ContactItem
          title="Pays"
          text="France"
          icon={faFlag}
          target="_blank"
          href="https://maps.app.goo.gl/PaWsMLj1gVu4Yznv5"
        />
        <ContactItem
          title="Téléphone"
          text="+33 7 82 71 33 11"
          icon={faPhone}
          href="tel:+33782713311"
          copyText="+33782713311"
        />
        <ContactItem
          title="Email"
          text="thomas.batista@outlook.fr"
          icon={faEnvelope}
          href="mailto:thomas.batista@outlook.fr"
          copyText="thomas.batista@outlook.fr"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
          className="sm:col-span-2 lg:col-span-4 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-zinc-700/60"
        >
          <iframe
            className="w-full outline-none border-0 block"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5676555.922327279!2d-2.6996803741838713!3d45.996104433386634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd54a02933785731%3A0x6bfd3f96c747d9f7!2sFrance!5e0!3m2!1sfr!2sfr!4v1787910878576!5m2!1sfr!2sfr"
            height="380"
            loading="lazy"
            title="Localisation Mallemort"
          />
        </motion.div>

        <ContactForm />
      </div>
    </section>
  )
}
