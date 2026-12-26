import certifications from "../../data/certifications";
import securityNavigation from "../../data/securityNavigation";
import securityIcons from "../../data/securityIcons";
import DevelopmentProgress from "./DevelopmentProgress";
import TodaysObjectives from "./TodaysObjectives";
import { CodeXml, Layers, ShieldCheck } from "lucide-react";


function SecurityOverview({ onSectionChange }) {
  const completedCourses = certifications.filter(
    (certification) => certification.status === "Completed",
  ).length;

  const ongoingCourses = certifications.filter(
    (certification) => certification.status === "In Progress",
  ).length;

  const totalCourses = certifications.length;

  const shortcutModules = securityNavigation.filter(
    (section) => section.id !== "overview",
  );

  return (
    <section className="security-overview">
      <h2>Security Operations Overview</h2>

      <p className="security-overview-intro">
        A hands-on space for secure development, vulnerability analysis and
        defensive engineering.
      </p>

      {/* Development Progress */}
      <DevelopmentProgress />

      {/* Dashboard: Objectives and Course Statistics */}
      <div className="security-dashboard-grid">
        <TodaysObjectives />
        <div className="course-statistics-panel">
          <h2>Course Statistics</h2>

          <div className="security-stats-grid">
            <article className="security-stat-card">
              <CodeXml className="security-stat-icon" size={28} strokeWidth={1.5} />
              <span className="security-stat-value">{totalCourses}</span>
              <h3>Total Courses</h3>
            </article>

            <article className="security-stat-card">
            
              <Layers className="security-stat-icon" size={28} strokeWidth={1.5} />
              <span className="security-stat-value">{completedCourses}</span>
              <h3>Completed Courses</h3>
            </article>

            <article className="security-stat-card">
              <ShieldCheck className="security-stat-icon" size={28} strokeWidth={1.5} />
              <span className="security-stat-value">{ongoingCourses}</span>
              <h3>Ongoing Training</h3>
            </article>
          </div>
        </div>
      </div>
      {/* Security Lab Navigation */}
      <h2 className="security-shortcuts-heading">Explore the Security Lab</h2>

      <div className="security-shortcuts-grid">
        {shortcutModules.map((section) => (
          <button
            key={section.id}
            type="button"
            className="security-shortcut-card"
            onClick={() => onSectionChange(section.id)}
          >
            <span className="security-shortcut-icon" aria-hidden="true">
              {(()=> {
                const Icon = securityIcons[section.id];
                return Icon ? <Icon size={28} strokeWidth={1.5} /> : null;
              })()}
            </span>

            <span className="security-shortcut-title">{section.label}</span>

            <span className="security-shortcut-action">Explore Module →</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default SecurityOverview;
