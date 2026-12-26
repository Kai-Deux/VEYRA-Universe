import { useState } from "react";
import securityMemory from "../../data/securityMemory.js";
import MemoryCard from "./MemoryCard.jsx";

function SecurityMemory() {
  const [selectedModule, setSelectedModule] = useState(null);

  const activeModule = securityMemory.find(
    (module) => module.id === selectedModule,
  );

  return (
    <section className="security-memory">
      <h2>Memory</h2>

      <p className="security-memory-intro">
        Key concepts, techniques and security knowledge for quick revision.
      </p>

      {!activeModule && (
        <div className="memory-grid">
          {securityMemory.map((module) => (
            <MemoryCard
              key={module.id}
              module={module}
              onSelect={setSelectedModule}
            />
          ))}
        </div>
      )}
      {activeModule && (
        <div className="memory-detail">
          <button
            type="button"
            className="memory-back-button"
            onClick={() => setSelectedModule(null)}
          >
            ← Return to Memory
          </button>
          <h3>{activeModule.title}</h3>

          <p>{activeModule.description}</p>
          <div className="memory-topics">
            {activeModule.topics.map((topic) => (
              <article key={topic.id} className="memory-topic-card">
                <h4>{topic.title}</h4>

                <div className="memory-topic-definition">
                  <h5>Definition</h5>
                  <p>{topic.definition}</p>
                </div>

                <div className="memory-topic-example">
                  <h5>Practical Example</h5>
                  <p>{topic.example}</p>
                </div>

                <div className="memory-topic-mitigation">
                  <h5>Defensive Measures</h5>
                  <p>{topic.mitigation}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default SecurityMemory;
