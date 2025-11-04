import { Project } from '../types/project'

export const projects: Project[] = [
  {
    id: 1,
    title: "Project One",
    description: "A stunning 3D visualization project using Three.js and React Three Fiber",
    technologies: ["React", "Three.js", "TypeScript", "Tailwind CSS"],
    image: "/project1.jpg", // Placeholder - replace with actual image
    link: "https://github.com/yourusername/project1"
  },
  {
    id: 2,
    title: "Project Two",
    description: "Interactive web application with complex 3D animations",
    technologies: ["React", "GSAP", "Three.js", "Framer Motion"],
    image: "/project2.jpg", // Placeholder - replace with actual image
    link: "https://github.com/yourusername/project2"
  },
  {
    id: 3,
    title: "Project Three",
    description: "Immersive 3D user experience with dynamic lighting",
    technologies: ["React Three Fiber", "Blender", "TypeScript"],
    image: "/project3.jpg", // Placeholder - replace with actual image
    link: "https://github.com/yourusername/project3"
  }
];