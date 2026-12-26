function CertificationCard({ certification }) {
  return (
    <article
      className={`certification-card ${certification.id === "wethinkcode-codequest" ? "certification-card-landscape" : ""}`}
    >
      <h3>{certification.title}</h3>
      <p className="certification-category">{certification.category}</p>
      <p className="certification-provider">{certification.provider}</p>
      <span
        className={`certification-status ${
          certification.status === "Completed"
            ? "status-completed"
            : "status-in-progress"
        }`}
      >
        {certification.status}
      </span>
      {certification.completionDate && (
        <time
          className="certification-date"
          dateTime={certification.completionDate}
        >
          Completed:{" "}
          {new Date(
            `${certification.completionDate}T00:00:00`,
          ).toLocaleDateString("en-ZA", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
      )}
      {certification.image && (
        <figure className="certification-evidence">
          <a
            href={certification.image}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={certification.image}
              alt={`${certification.title} certificate issued by ${certification.provider}`}
              className="certification-image"
              loading="lazy"
            />
          </a>

          <figcaption>View Certificate</figcaption>
        </figure>
      )}
      {certification.skills?.length > 0 && (
        <div className="certification-skills">
          <h4>Course Topics</h4>
          <ul>
            {certification.skills.map((skill) => (
              <li key={skill}> {skill}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export default CertificationCard;
