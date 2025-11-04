import { Suspense } from 'react'
import { motion } from 'framer-motion'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Section from './components/Section'
import CanvasWrapper from './components/CanvasWrapper'
import HeroScene from './components/HeroScene'
import ProjectCard from './components/ProjectCard'
import { projects } from './data/projects'

const App = () => {
  return (
    <div className="relative bg-dark-bg text-white min-h-screen">
      <CanvasWrapper>
        <HeroScene />
      </CanvasWrapper>

      <NavBar />
      
      {/* Hero Section */}
      <Section id="home" className="relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Creative <span className="text-neon">3D</span> Developer
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Crafting immersive digital experiences with React Three Fiber
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Featured <span className="text-neon">Projects</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </Section>

      {/* About Section */}
      <Section id="about">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            About <span className="text-neon">Me</span>
          </h2>
          <div className="glass-panel p-8">
            <p className="text-lg text-gray-300 mb-8">
              I'm a creative developer passionate about building immersive web experiences
              using cutting-edge technologies. Specializing in 3D web development
              and interactive animations.
            </p>
            <h3 className="text-2xl font-semibold mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-4">
              {[
                'React',
                'Three.js',
                'TypeScript',
                'Tailwind CSS',
                'Framer Motion',
                'React Three Fiber',
                'GLSL',
                'WebGL',
              ].map((tech) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 bg-glass rounded-full text-neon"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Get in <span className="text-neon">Touch</span>
          </h2>
          <div className="glass-panel p-8">
            <p className="text-lg text-gray-300 mb-8 text-center">
              Have a project in mind? Let's create something amazing together.
            </p>
            <motion.a
              href="mailto:your.email@example.com"
              className="block w-fit mx-auto px-8 py-3 bg-neon/20 hover:bg-neon/30 text-neon rounded-lg transition-colors text-lg font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Email
            </motion.a>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  )
}

export default App