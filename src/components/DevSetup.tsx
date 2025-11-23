import React from 'react';
import { devSetup } from '../utils/data';

const DevSetup: React.FC = () => {
  return (
    <section className="dev-setup" id="setup">
      <div className="section-header">
        <h2>Developer Setup</h2>
        <p>My development environment and tools</p>
      </div>

      <div className="setup-grid">
        {/* Editor Section */}
        <div className="setup-card setup-editor">
          <div className="setup-card-header">
            <i className="fas fa-code setup-icon"></i>
            <h3>{devSetup.editor.name}</h3>
          </div>
          <p className="setup-description">{devSetup.editor.description}</p>

          <div className="setup-details">
            <h4><i className="fas fa-puzzle-piece"></i> Extensions</h4>
            <ul className="setup-list">
              {devSetup.editor.extensions.map((ext, index) => (
                <li key={index}>
                  <strong>{ext.name}</strong>
                  <span>{ext.description}</span>
                </li>
              ))}
            </ul>

            <h4><i className="fas fa-cog"></i> Settings</h4>
            <div className="setup-settings">
              <div className="setting-item">
                <span className="setting-label">Font:</span>
                <span className="setting-value">{devSetup.editor.settings.font}</span>
              </div>
              <div className="setting-item">
                <span className="setting-label">Theme:</span>
                <span className="setting-value">{devSetup.editor.settings.theme}</span>
              </div>
              <div className="setting-item">
                <span className="setting-label">Transparency:</span>
                <span className="setting-value">
                  {devSetup.editor.settings.transparency ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Terminal Section */}
        <div className="setup-card setup-terminal">
          <div className="setup-card-header">
            <i className="fas fa-terminal setup-icon"></i>
            <h3>{devSetup.terminal.name}</h3>
          </div>
          <p className="setup-description">{devSetup.terminal.description}</p>

          <div className="setup-details">
            <h4><i className="fas fa-fish"></i> Shell</h4>
            <div className="shell-info">
              <div className="shell-item">
                <strong>{devSetup.terminal.shell.name}</strong>
                <span>{devSetup.terminal.shell.description}</span>
              </div>
              <div className="shell-item">
                <strong>{devSetup.terminal.shell.prompt}</strong>
                <span>{devSetup.terminal.shell.promptDescription}</span>
              </div>
            </div>

            <h4><i className="fas fa-font"></i> Font</h4>
            <div className="font-info">
              <strong>{devSetup.terminal.font.name}</strong>
              <span>{devSetup.terminal.font.description}</span>
              <code>{devSetup.terminal.font.variant}</code>
            </div>
            <img className="terminal-logo" src="projects/logos/terminal.png" alt="terminal" />
          </div>
        </div>
      </div>

      {/* Systems Section */}
      <div className="systems-section">
        <h3 className="systems-title">
          <i className="fas fa-server"></i> Development Systems
        </h3>
        <div className="systems-grid">
          {devSetup.systems.map((system, index) => (
            <div key={index} className="system-card">
              <div className="system-header">
                <i className={`fab ${system.icon} system-icon`}></i>
                <div>
                  <h4>{system.name}</h4>
                  <span className="system-type">{system.type}</span>
                </div>
              </div>
              <p className="system-description">{system.description}</p>
              <div className="system-uses">
                <strong>Primary Uses:</strong>
                <ul>
                  {system.uses.map((use, useIndex) => (
                    <li key={useIndex}>{use}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DevSetup;
