function DevelopmentProgress() {
  const milestones = [
    {
      name: "Security Lab Foundation",
      status: "Completed",
      progress: 100,
    },
    {
      name: "Memory Interface",
      status: "Completed",
      progress: 100,
    },
    {
      name: "Security Navigation",
      status: "Completed",
      progress: 100,
    },
    {
      name: "Security Hero",
      status: "Completed",
      progress: 100,
    },
    {
      name: "Course Statistics Icons",
      status: "Completed",
      progress: 100,
    },
  ];

  return (
    <section className="development-progress">
      <h2>Development Progress</h2>
      <div className="progress-milestones">
        {milestones.map((milestone) => (
          <article className="progress-milestone" key={milestone.name}>
            <div className="progress-milestone-header">
              <h3>{milestone.name}</h3>
              <span>{milestone.status}</span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label={milestone.name}
              aria-valuenow={milestone.progress}
              aria-valuetext={`${milestone.progress}% complete`}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="progress-fill"
                style={{ width: `${milestone.progress}%` }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default DevelopmentProgress;
