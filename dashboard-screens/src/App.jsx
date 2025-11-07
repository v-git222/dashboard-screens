import React, { useEffect, useState } from "react";
import "./App.css";
import logo from "./assets/logo.svg";
import funding from "./assets/funding.svg";
import compliance from "./assets/compliance.svg";
import investor from "./assets/investor.svg";
import msg from "./assets/msgs.svg";
import outreach from "./assets/outreach.svg";
import overview from "./assets/overview.svg";
import Subtitle from "./components-and-styles/Subtitle";
import Profile from "./components-and-styles/Profile";

export default function App() {
  const [dark, setDark] = useState(false);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [active, setActive] = useState("Overview");
const subtitles = {
  "Overview": "Quick insights into your platform’s activity and progress.",
  "Outreach Sent": "Track outreach, manage relationships, and monitor engagement.",
  "Investor Inquiries": "Monitor incoming investor interests and responses.",
  "Funding Progress": "Visualize your funding milestones and commitments.",
  "Documents & Compliance": "Access and manage required compliance documentation.",
  "Messages": "Communicate seamlessly with investors and partners.",
};
  const data = [
    "Dashboard Overview",
    "Project Timeline",
    "User Analytics",
    "Settings and Preferences",
    "Notifications Panel",
    "Team Members",
    "Integrations",
    "Activity Logs",
    "Reports and Insights",
  ];

  useEffect(() => {
    if (!query.trim()) setResults([]);
    else {
      const filtered = data.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (root) {
      root.style.background = dark ? "#000000" : "#ffffff";
      root.style.color = dark ? "#ffffff" : "#000000";
    }
  }, [dark]);

  // Sidebar structure with icon mapping
  const sidebar = [
    {
      section: "MAIN",
      items: [
        { name: "Overview", icon: overview },
      ],
    },
    {
      section: "INVESTORS",
      items: [
        { name: "Outreach Sent", icon: outreach },
        { name: "Investor Inquiries", icon: investor },
        { name: "Funding Progress", icon: funding },
      ],
    },
    {
      section: "COMPLIANCE",
      items: [
        { name: "Documents & Compliance", icon: compliance },
      ],
    },
    {
      section: "COMMUNICATION",
      items: [
        { name: "Messages", icon: msg },
      ],
    },
  ];

  return (
    <div
      className={`page ${dark ? "dark" : "light"} ${
        leftCollapsed ? "left-collapsed" : "left-expanded"
      }`}
    >
      {/* Searchbar */}
      <div className="searchbar-wrapper">
        <div className="searchbar">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="search-icon"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="clear" onClick={() => setQuery("")}>
              ✕
            </button>
          )}
          {results.length > 0 && (
            <ul className="results">
              {results.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <button
          className="toggle"
          onClick={() => setDark((s) => !s)}
          title={dark ? "Light mode" : "Dark mode"}
        >
          {dark ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="M4.2 4.2l1.4 1.4" />
                <path d="M18.4 18.4l1.4 1.4" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="M4.2 19.8l1.4-1.4" />
                <path d="M18.4 5.6l1.4-1.4" />
              </g>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                fill="currentColor"
              />
            </svg>
          )}
        </button>
      </header>

      {/* Layout */}
      <div className="layout">
        <aside className={`left ${leftCollapsed ? "collapsed" : ""}`}>
          <div className="left-top">
            <div className="logo">
              {/* <img src={logo} alt="Logo" className="logo-img" /> */}
            </div>
            <button
              className="chev-toggle"
              onClick={() => setLeftCollapsed((s) => !s)}
              title={leftCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {leftCollapsed ? (
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path
                    d="M8 6l6 6-6 6M2 6l6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path
                    d="M16 6l-6 6 6 6M22 6l-6 6 6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Sidebar Items */}
          <nav className="sidebar">
            <img src={logo} className="logo"/>
            {sidebar.map((group) => (
              <div key={group.section} className="sidebar-section">
                <p className="sidebar-title">{group.section}</p>
                <div className="sidebar-items">
                  {group.items.map((item) => (
                    <button
                      key={item.name}
                      className={`sidebar-item ${
                        active === item.name ? "active" : ""
                      }`}
                      onClick={() => setActive(item.name)}
                    >
                      
                      <img
                        src={item.icon}
                        alt={`${item.name} icon`}
                        className="sidebar-icon"
                      />
                      <span className="sidebar-label">{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <main className="center">
          <h1>{active}</h1>
           <div className="spacer-xl"></div> 
          <Subtitle text={subtitles[active]} dark={dark} />
        </main>
        <aside className="right" >
          <Profile/>
        </aside>
      </div>
    </div>
  );
}
