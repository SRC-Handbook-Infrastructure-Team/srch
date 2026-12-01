import { Link } from "react-router-dom";
import { getSectionIconById } from "../util/sectionIcons";

export default function CaseStudyCard({ study, heading: Heading = "h2" }) {
  const topicIcon = getSectionIconById(study.sectionId, "light");

  return (
    <Link to={study.href} className="case-study-card">
      <Heading className="case-study-card-title">
        {topicIcon && (
          <span
            className="case-study-card-topic-icon"
            style={{ "--case-study-icon": `url("${topicIcon}")` }}
            aria-hidden="true"
          />
        )}
        <span className="case-study-card-title-text">{study.title}</span>
      </Heading>
      <p>{study.description}</p>
    </Link>
  );
}
