import React from 'react';
import { skills, skillCategories } from '../utils/data';

const Skills: React.FC = () => {
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  const getIcon = (category: string) => {
    const icons: Record<string, string> = {
      frontend: 'fa-code',
      backend: 'fa-server',
      database: 'fa-database',
      hardware: 'fa-microchip',
    };
    return icons[category] || 'fa-code';
  };

  return (
    <section className="skills" id="skills">
      <div className="section-header">
        <h2>My Skills</h2>
        <p>Technologies and tools I work with</p>
      </div>

      <div className="skills-grid">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <div key={category} className="skill-category">
            <h3>
              <i className={`fas ${getIcon(category)} skill-icon`}></i>
              {skillCategories[category as keyof typeof skillCategories]}
            </h3>
            <ul className="skill-list">
              {categorySkills.map((skill, index) => (
                <li key={index}>{skill.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
