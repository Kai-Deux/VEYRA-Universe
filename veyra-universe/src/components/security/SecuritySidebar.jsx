import securityNavigation from "../../data/securityNavigation.js";
import securityIcons, { ShieldCheck } from "../../data/securityIcons.js";

function SecuritySidebar({ activeSection, onSectionChange }) {
  return (
    <nav className="security-sidebar" aria-label="Security Lab navigation">
      <h2 className="security-sidebar-heading">
        <ShieldCheck size={28} strokeWidth={1.5} aria-hidden="true" />
        <span>Security Lab</span>
      </h2>
      <div className="security-nav-links">
        {securityNavigation.map((section) => {
          const Icon = securityIcons[section.id] || ShieldCheck;

          return (
            <button
              key={section.id}
              type="button"
              className={`security-nav-button ${
                activeSection === section.id ? "active" : ""
              }`}
              onClick={() => onSectionChange(section.id)}
              aria-current={activeSection === section.id ? "page" : undefined}
            >
              <span className="security-nav-icon" aria-hidden="true">
                <Icon size={24} strokeWidth={1.5} />
              </span>

              <span>{section.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default SecuritySidebar;
