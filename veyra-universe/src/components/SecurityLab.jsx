import { useState } from "react";
import CertificationCard from "./security/CertificationCard.jsx";
import certifications from "../data/certifications.js";
import SecuritySidebar from "./security/SecuritySidebar.jsx";
import SecurityOverview from "./security/SecurityOverview.jsx";
import SecurityMemory from "./security/SecurityMemory.jsx";
import SecurityHero from "./security/SecurityHero.jsx";

function SecurityLab() {
  const [activeSection, setActiveSection] = useState("overview");

  return (
    <div className="security-lab">
      <SecuritySidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <div className="security-dashboard-content">
        <SecurityHero sequence="005" title="The Security Lab" />


        {activeSection === "overview" && (
          <SecurityOverview onSectionChange={setActiveSection} />
        )}

        {activeSection === "memory" && <SecurityMemory />}

        {activeSection === "certifications" && (
          <section className="certifications-section">
            <h2>Certification & Training</h2>

            <div className="certifications-grid">
              {certifications.map((certification) => (
                <CertificationCard
                  key={certification.id}
                  certification={certification}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default SecurityLab;
