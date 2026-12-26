function UniverseHeader({ activeDestination, onNavigate }) {
  const navigation = [
    { id: "home", label: "Home", icon: "⌂" },
    { id: "lab", label: "Projects", icon: "▱" },
    { id: "security", label: "Security Lab", icon: "♢" },
    { id: "profile", label: "About", icon: "◎" },
  ];

  return (
    <header className="universe-header">
      <div className="universe-brand">
        <span className="universe-brand-title">VEYRA Universe</span>
        <span className="universe-brand-subtitle">Interactive Portfolio</span>
      </div>

      <nav className="universe-navigation" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`universe-nav-button ${activeDestination === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
            aria-current={activeDestination === item.id ? "page" : undefined}
          >
            <span aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="universe-user">
        <span className="universe-user-avatar">R</span>
        <div className="universe-user-details">
          <span> Rohisha</span>
          <span>Software Engineer</span>
        </div>
      </div>
    </header>
  );
}

export default UniverseHeader;
