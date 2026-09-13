import { useParams } from "react-router-dom";
import { projects } from "../data/projects";
import "./ProjPage.css";
import useScroll from "../helpers/scroll";

function ProjPage() {
  useScroll();

  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) return <h2>Project not found</h2>;

  return (
    <div className="project-container">
      <h1 className="title item">{project.name}</h1>

      <div className="supports item">
        <p>{project.summary}</p>
        <p>{project.date}</p>
      </div>

      <img
        className="project-image item"
        src={project.picture}
        alt={project.imageDesc}
      />

      <p className="img-desc item">{project.imageDesc}</p>

      <div className="section-divider item"></div>

      <h3 className="list-title item">Goal</h3>
      <p className="long-desc item">{project.goal}</p>

      <div className="section-divider item"></div>

      <h3 className="list-title bullet-list item">Tools Used</h3>
      <ul className="proj-list-elements item">
        {(project.toolsUsed ?? []).map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>

      <div className="section-divider item"></div>

      <h3 className="list-title bullet-list item">Skills Learned</h3>
      <ul className="proj-list-elements item">
        {(project.skillsLearned ?? []).map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="section-divider item"></div>

      <h3 className="list-title numbered-list item">Steps Taken</h3>
      <ol className="proj-list-elements numbered-list item">
        {(project.stepsTaken ?? []).map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <div className="section-divider item"></div>

      <h3 className="list-title item">Findings</h3>
      <p className="long-desc item">{project.findings}</p>

      <div className="section-divider item"></div>

      <h3 className="list-title item">Recommendations</h3>
      <p className="long-desc item">{project.recommendation}</p>

      <div className="section-divider item"></div>

      <h3 className="list-title item">What I Learned</h3>
      <p className="long-desc item">{project.lessonsLearned}</p>

      {project.links?.length > 0 && (
        <>
          <div className="section-divider item"></div>

          <h3 className="list-title item">Links</h3>

          <ul className="proj-list-elements item">
            {project.links.map((link) => (
              <li key={link.url}>
                <a
                  className="project-link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default ProjPage;