import { useParams } from "react-router-dom";
import { experiences } from "../data/experiences";
import "./ExpPage.css";
import useScroll from "../helpers/scroll";

function ExpPage() {
  useScroll();

  const { id } = useParams();

  const experience = experiences.find((e) => e.id === id);

  if (!experience) return <h2>Experience not found</h2>;

  return (
    <div className="experience-container">
      <h1 className="experience-title item">{experience.title}</h1>

      <div className="experience-supports item">
        <p>{experience.company}</p>
        <p>{experience.date}</p>
      </div>

      <p className="experience-img-desc item">
        {experience.imageDesc}
      </p>

      <div className="experience-divider item"></div>

      <h3 className="experience-list-title item">Summary</h3>
      <p className="experience-long-desc item">
        {experience.summary}
      </p>

      <div className="experience-divider item"></div>

      <h3 className="experience-list-title item">Responsibilities</h3>
      <ol className="experience-list-elements experience-numbered-list item">
        {(experience.responsibilities ?? []).map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ol>

      <div className="experience-divider item"></div>

      <h3 className="experience-list-title item">Tools Used</h3>
      <ul className="experience-list-elements experience-no-bullets item">
        {(experience.toolsUsed ?? []).map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>

      <div className="experience-divider item"></div>

      <h3 className="experience-list-title item">Skills Developed</h3>
      <ul className="experience-list-elements experience-no-bullets item">
        {(experience.skillsDeveloped ?? []).map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="experience-divider item"></div>

      <h3 className="experience-list-title item">Accomplishments</h3>
      <ol className="experience-list-elements experience-numbered-list item">
        {(experience.accomplishments ?? []).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>

      <div className="experience-divider item"></div>

      <h3 className="experience-list-title item">What I Learned</h3>
      <p className="experience-long-desc item">
        {experience.lessonsLearned}
      </p>

      {experience.links?.length > 0 && (
        <>
          <div className="experience-divider item"></div>

          <h3 className="experience-list-title item">Links</h3>

          <ul className="experience-list-elements experience-no-bullets item">
            {experience.links.map((link) => (
              <li key={link.url}>
                <a
                  className="experience-link"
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

export default ExpPage;