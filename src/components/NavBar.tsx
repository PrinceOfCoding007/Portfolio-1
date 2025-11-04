import { motion } from 'framer-motion'
import { Link } from 'react-scroll'

const NavBar = () => {
  const navItems = [
    { name: 'Home', to: 'home' },
    { name: 'Projects', to: 'projects' },
    { name: 'About', to: 'about' },
    { name: 'Contact', to: 'contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full z-50 top-0 left-0 px-6 py-4"
    >
      <div className="glass-panel max-w-7xl mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <motion.a
            href="#"
            className="text-2xl font-bold text-neon"
            whileHover={{ scale: 1.05 }}
          >
            Portfolio
          </motion.a>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                className="cursor-pointer hover:text-neon transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default NavBar