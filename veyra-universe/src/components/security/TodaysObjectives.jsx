function TodaysObjectives() {
  const objectives = [
    {
      name: "Complete Development Progress panel",
      completed: true,
    },
    {
      name: "Style the progress indicators",
      completed: true,
    },
    {
      name: "Integrate Development Progress",
      completed: true,
    },
    {
      name: "Build Today's Objectives panel",
      completed: true,
    },
    {
      name: "Integrate Today's Objectives",
      completed: true,
    },
    {
        name: "Add Course Statistics Icons",
        completed: true,
    },
  ];
  const completedObjectives = objectives.filter(
    (objective) => objective.completed,
  ).length;

  const progressPercentage = Math.round(
    (completedObjectives / objectives.length) * 100,
  );

  return (
    <section className="todays-objectives">
      <h2>Today's Objectives</h2>
      <div className="objectives-summary">
        <span>
          {completedObjectives} of {objectives.length} completed
        </span>
        <span>{progressPercentage}%</span>
      </div>
      <div
        className="objectives-progress-track"
        role="progressbar"
        aria-label="Today's objectives completion"
        aria-valuenow={progressPercentage}
        aria-valuetext={`${progressPercentage}% complete`}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          className="objectives-progress-fill"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <div className="objectives-list">
        {objectives.map((objective) => (
          <div className="objective-item" key={objective.name}>
            <span className="objective-indicator">
              {objective.completed ? "✓" : "○"}
            </span>
            <span className={objective.completed ? "objective-completed" : ""}>
              {objective.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TodaysObjectives;
