import Section from "../Util/Section";
import Row from "../Util/Row";
import styles from "../../stylesheets/components/Section/Projects.module.sass";
import ProjectCard from "../ProjectCard";
import projects from "../../data/projects.json";

const { projectsDiv, projectsRow } = styles;

const Projects = () => (
  <Section>
    <div className={projectsDiv}>
      <Row className={projectsRow}>
        {projects.projectList.map((project) => (
          <ProjectCard
            imageLink={project.imageLink}
            imageAlt={project.imageAlt}
            title={project.title}
            subtitle={project.subtitle}
            text={project.text}
            blogPost={project.blogPost}
            key={project.title}
          />
        ))}
      </Row>
    </div>
  </Section>
);

export default Projects;
