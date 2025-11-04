import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface SectionProps {
  id: string
  className?: string
  children: ReactNode
}

const Section = ({ id, className = '', children }: SectionProps) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`section-padding min-h-screen flex items-center ${className}`}
    >
      {children}
    </motion.section>
  )
}

export default Section