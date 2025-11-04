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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1 
                className="text-6xl md:text-8xl font-bold mb-6 relative"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 1, type: "spring" }}
              >
                <motion.span
                  className="inline-block"
                  whileHover={{ scale: 1.1, color: "#6366F1" }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  Prince
                </motion.span>
                {" "}
                <motion.span
                  className="inline-block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  Choubey
                </motion.span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="relative"
              >
                <motion.p 
                  className="text-2xl text-transparent bg-gradient-to-r from-tertiary via-quaternary to-accent bg-clip-text font-medium mb-6"
                  animate={{ 
                    backgroundPosition: ["0%", "100%"],
                    transition: { duration: 5, repeat: Infinity, repeatType: "reverse" }
                  }}
                >
                  Data Engineer | PySpark | Azure Synapse | Databricks | Snowflake
                </motion.p>
              </motion.div>

              <motion.div 
                className="flex flex-wrap justify-center gap-6 mb-8"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
                initial="hidden"
                animate="show"
              >
                {[
                  { href: "mailto:princechoubey01@outlook.com", text: "Email", icon: "📧" },
                  { href: "tel:+916263177977", text: "Phone", icon: "📱" },
                  { href: "https://linkedin.com/in/prince-choubey-9a6621290", text: "LinkedIn", icon: "💼" },
                  { href: "https://github.com/PrinceOfCoding007", text: "GitHub", icon: "💻" }
                ].map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 hover:bg-gradient-1/20"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 }
                    }}
                  >
                    <span>{link.icon}</span>
                    <span className="text-white">{link.text}</span>
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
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
              Results-driven Data Engineer with expertise in designing and optimizing scalable ETL pipelines
              across cloud platforms including Azure Synapse, Databricks, and Snowflake. Certified DP-900
              Microsoft Azure Data Fundamentals with strong problem-solving skills demonstrated through
              300+ solved LeetCode problems.
            </p>
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4 text-primary">Experience</h3>
              <div className="mb-4">
                <h4 className="text-xl font-medium text-secondary">3D Global IT Consultant – Data Engineer</h4>
                <p className="text-gray-400">June 2024 – Present</p>
                <ul className="list-disc list-inside text-gray-300 mt-2 space-y-2">
                  <li>Designed and implemented ETL pipelines in Azure Databricks and ADF</li>
                  <li>Built Python scripts for automated data ingestion and validation</li>
                  <li>Created silver and gold layer transformations using PySpark</li>
                  <li>Developed 40+ advanced SQL scripts and stored procedures</li>
                </ul>
              </div>
            </div>
            <h3 className="text-2xl font-semibold mb-4 text-primary">Technical Skills</h3>
            <div className="flex flex-wrap gap-4">
              {[
                'Python',
                'PySpark',
                'SQL',
                'Azure Synapse',
                'Databricks',
                'Snowflake',
                'Delta Lake',
                'ETL Pipelines',
                'Azure Data Factory',
                'REST APIs',
                'Git',
                'Docker',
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
            <div className="text-lg text-gray-300 mb-8 text-center space-y-4">
              <p>Looking for opportunities in Data Engineering and ETL Pipeline Development.</p>
              <p>Certified DP-900 Microsoft Azure Data Fundamentals</p>
              <p>300+ LeetCode problems solved</p>
            </div>
            <motion.a
              href="mailto:princechoubey01@outlook.com"
              className="block w-fit mx-auto px-8 py-3 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg transition-colors text-lg font-medium"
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