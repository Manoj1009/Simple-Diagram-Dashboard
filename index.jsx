import React, { useState } from 'react';
import { Cpu, Loader2, ImagePlus } from 'lucide-react';

export default function ComponentList({ components, isLoading }) {
  const [activeId, setActiveId] = useState(null);

  if (isLoading) {
    return (
      <div className="sidebar">
        <h3>Circuit Components</h3>
        <div style={{ padding: "3rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", color: "#64748b", gap: "1rem" }}>
          <Loader2 size={32} className="animate-spin" />
          <p>Analyzing diagram...</p>
        </div>
      </div>
    );
  }

  if (!components || components.length === 0) {
    return (
      <div className="sidebar">
        <h3>Circuit Components</h3>
        <div style={{ padding: "4rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", color: "#94a3b8", gap: "1rem", textAlign: "center" }}>
          <ImagePlus size={48} style={{ opacity: 0.5 }} />
          <p>Upload a diagram to detect valid components</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sidebar">
      <h3>Circuit Components</h3>
      <ul className="component-ul">
        {components.map((component) => (
          <li
            key={component.id}
            className={`component-item ${activeId === component.id ? 'active' : ''}`}
            onClick={() => setActiveId(component.id)}
          >
            <Cpu size={18} style={{ marginRight: "12px", opacity: activeId === component.id ? 1 : 0.5 }} />
            {component.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
