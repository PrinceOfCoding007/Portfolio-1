import { Project } from '../types/project'

export const projects: Project[] = [
  {
    id: 1,
    title: "Azure Data Lakehouse ETL Automation",
    description: "End-to-end ETL pipelines for ingesting historical and incremental data from multiple sources into Delta Lake",
    technologies: ["PySpark", "Azure Synapse", "Databricks", "Delta Lake", "REST APIs"],
    image: "/data-lakehouse.jpg", // Placeholder - replace with actual image
    link: "https://github.com/PrinceOfCoding007"
  },
  {
    id: 2,
    title: "Dynamic Data Pipeline Orchestration",
    description: "Parameter-driven, reusable pipelines for automated data ingestion with retry mechanisms and logging",
    technologies: ["Azure Data Factory", "PySpark", "Python", "Delta Lake"],
    image: "/pipeline.jpg", // Placeholder - replace with actual image
    link: "https://github.com/PrinceOfCoding007"
  },
  {
    id: 3,
    title: "Real-time Data Processing Pipeline",
    description: "Implemented batch and near real-time data pipelines with schema evolution and incremental merges",
    technologies: ["PySpark", "Azure Databricks", "Delta Lake", "Python"],
    image: "/realtime.jpg", // Placeholder - replace with actual image
    link: "https://github.com/PrinceOfCoding007"
  },
  {
    id: 4,
    title: "Metadata Validation Framework",
    description: "Automated metadata validation and dynamic configuration management for ETL pipelines",
    technologies: ["Python", "Azure Functions", "Delta Lake", "PySpark"],
    image: "/metadata.jpg", // Placeholder - replace with actual image
    link: "https://github.com/PrinceOfCoding007"
  }
];