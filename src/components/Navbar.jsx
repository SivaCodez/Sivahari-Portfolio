const TABS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeTab, onSelectTab }) {
  return (
    <nav className="navbar" aria-label="Primary Navigation">
      <ul className="navbar-list">
        {TABS.map((tab) => (
          <li key={tab.id}>
            <button
              type="button"
              className={`navbar-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onSelectTab(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
