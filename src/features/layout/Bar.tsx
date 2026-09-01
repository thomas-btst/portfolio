import { faEnvelopeOpen, faFileLines } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link, useLocation } from 'react-router-dom'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import profile from '../../assets/profile.webp'
import { ThemeToggle } from '../ThemeToggle'
import { LanguageToggle } from '../LanguageToggle'
import { HTMLAttributeAnchorTarget } from 'react'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'

export function Bar({ routes }: { routes: { pth: string; name: string }[] }) {
  const currentPath = useLocation().pathname

  const links = Array<[IconProp, string, string, HTMLAttributeAnchorTarget?]>(
    [faGithub, 'GitHub', 'https://github.com/thomas-btst', '_blank'],
    [faLinkedin, 'LinkedIn', 'https://www.linkedin.com/in/thomas-batista', '_blank'],
    [faEnvelopeOpen, 'Email', 'mailto:thomas.batista@outlook.fr'],
    [faFileLines, 'CV', '/cv.pdf', '_blank'],
  ).map((link) => ({
    img: link[0],
    alt: link[1],
    href: link[2],
    target: link[3],
  }))

  return (
    <header className="flex flex-col lg:flex-row space-y-10 lg:space-y-0 relative justify-between items-center py-4 px-4 mb-3 lg:mb-0 select-none">
      {/* Logo & Name */}
      <div className="flex justify-between lg:justify-start w-full lg:w-auto lg:flex-1 space-x-3">
        <Link to="/" className="flex items-center gap-x-2">
          <img
            src={profile}
            alt="Profil"
            loading="lazy"
            decoding="async"
            className="mx-2 w-10 aspect-square object-cover rounded-md"
          />
          <span className="text-lg font-semibold">Thomas BATISTA</span>
        </Link>
        <div className="lg:hidden flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex lg:flex-1 justify-center">
        <ul className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 gap-x-6 items-center">
          {routes.map((route, i) => (
            <li key={i}>
              <Link
                to={route.pth}
                className={`relative uppercase font-bold text-sm tracking-wide transition-colors duration-300 
                                ${route.pth === currentPath ? 'text-purple-900 dark:text-purple-300' : ''}
                                hover:text-purple-900 dark:hover:text-purple-300 group`}
              >
                {route.name}
                <span
                  className={`absolute left-1/2 -bottom-1 h-0.5 bg-purple-900 dark:bg-purple-300 transition-all duration-300 rounded-full 
                                ${route.pth === currentPath ? 'w-full' : 'w-0 group-hover:w-full'} 
                                transform -translate-x-1/2`}
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Social Media Icons & Controls */}
      <div className="items-center gap-x-4 hidden lg:flex lg:flex-1 lg:justify-end">
        <ul className="flex space-x-3">
          {links.map((link, i) => (
            <li
              key={i}
              className="transition-all duration-200 hover:scale-[123%] hover:text-purple-900 dark:hover:text-purple-300"
            >
              <a href={link.href} target={link.target} className="p-2 flex" title={link.alt}>
                <FontAwesomeIcon className="w-5 h-5" icon={link.img} />
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  )
}
