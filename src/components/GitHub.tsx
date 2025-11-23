import React, { useState, useEffect } from 'react';
import { GitHubActivity } from '../types';

const GitHub: React.FC = () => {
  const [activities, setActivities] = useState<GitHubActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGitHubActivity = async () => {
      try {
        const response = await fetch('https://api.github.com/users/vaughnws/events/public');
        if (!response.ok) {
          throw new Error('Failed to fetch GitHub activity');
        }
        const data = await response.json();
        setActivities(data.slice(0, 3)); // Get last 3 activities
        setLoading(false);
      } catch (err) {
        setError('Unable to load GitHub activity');
        setLoading(false);
      }
    };

    fetchGitHubActivity();
  }, []);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    return date.toLocaleDateString();
  };

  const getActivityDescription = (activity: GitHubActivity): string => {
    const { type, payload } = activity;

    switch (type) {
      case 'PushEvent':
        return `Pushed to ${payload.ref?.replace('refs/heads/', '') || 'branch'}`;
      case 'CreateEvent':
        return `Created ${payload.ref_type} ${payload.ref || ''}`;
      case 'DeleteEvent':
        return `Deleted ${payload.ref_type} ${payload.ref || ''}`;
      case 'PullRequestEvent':
        return `${payload.action} a pull request`;
      case 'IssuesEvent':
        return `${payload.action} an issue`;
      case 'WatchEvent':
        return 'Starred a repository';
      case 'ForkEvent':
        return 'Forked a repository';
      default:
        return type.replace('Event', '');
    }
  };

  if (loading) {
    return (
      <section className="github-activity" id="github">
        <div className="section-header">
          <h2>GitHub Activity</h2>
          <p>Recent contributions and updates</p>
        </div>
        <div className="github-feed">
          <p style={{ textAlign: 'center', padding: '2rem' }}>
            <span className="loading"></span> Loading activity...
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="github-activity" id="github">
        <div className="section-header">
          <h2>GitHub Activity</h2>
          <p>Recent contributions and updates</p>
        </div>
        <div className="github-feed">
          <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-gray-500)' }}>
            {error}
          </p>
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <a
              href="https://github.com/vaughnws"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              Visit My GitHub <i className="fab fa-github"></i>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="github-activity" id="github">
      <div className="section-header">
        <h2>GitHub Activity</h2>
        <p>Recent contributions and updates</p>
      </div>

      <div className="github-feed">
        <ul className="activity-list">
          {activities.map((activity, index) => (
            <li key={index} className="activity-item">
              <div className="activity-type">{getActivityDescription(activity)}</div>
              <a
                href={activity.repo.url.replace('api.github.com/repos', 'github.com')}
                target="_blank"
                rel="noopener noreferrer"
                className="activity-repo"
              >
                {activity.repo.name}
              </a>
              <div className="activity-date">{formatDate(activity.created_at)}</div>
            </li>
          ))}
        </ul>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <a
            href="https://github.com/vaughnws"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            View More on GitHub <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GitHub;
