const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path fill="#4285F4" d="M3.6 1.8c-.4.2-.6.6-.6 1.1v18.2c0 .5.2.9.6 1.1L13.4 12z" />
    <path fill="#34A853" d="M3.6 1.8 13.4 12l2.9-2.9L5.2 2.2c-.6-.4-1.2-.5-1.6-.4z" />
    <path fill="#FBBC04" d="M16.3 9.1 13.4 12l2.9 2.9 3.4-1.9c1-.6 1-1.4 0-2z" />
    <path fill="#EA4335" d="M13.4 12 3.6 22.2c.4.1 1 0 1.6-.4l11.1-6.9z" />
  </svg>
);

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
    <path d="M16.37 1.43c0 1.14-.5 2.27-1.18 3.08-.74.9-1.99 1.57-2.99 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.57-2.27 1.2-2.98.81-.94 2.15-1.64 3.25-1.68.03.13.06.28.06.43zm4.56 15.71c-.03.07-.46 1.58-1.52 3.12-.94 1.34-1.94 2.71-3.43 2.71-1.52 0-1.9-.88-3.63-.88-1.7 0-2.3.91-3.67.91-1.38 0-2.33-1.26-3.43-2.8-1.29-1.82-2.32-4.63-2.32-7.28 0-4.28 2.8-6.55 5.55-6.55 1.45 0 2.68.95 3.6.95.87 0 2.22-1.01 3.9-1.01.61 0 2.89.06 4.38 2.19-.13.09-2.38 1.37-2.38 4.19 0 3.26 2.85 4.42 2.95 4.45z" />
  </svg>
);

function Badge({ href, icon, top, bottom, label }) {
  if (!href) {
    return (
      <span className="store-badge disabled" title={`${label} coming soon`}>
        {icon}
        <span>
          <small>Coming soon to</small>
          <b>{bottom}</b>
        </span>
      </span>
    );
  }
  return (
    <a className="store-badge" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {icon}
      <span>
        <small>{top}</small>
        <b>{bottom}</b>
      </span>
    </a>
  );
}

/** Google Play + App Store badges for one app. */
export default function StoreBadges({ app, light = false }) {
  return (
    <div className={`store-badges${light ? ' light' : ''}`}>
      <Badge href={app.play} icon={<PlayIcon />} top="Get it on" bottom="Google Play" label={`Get ${app.name} on Google Play`} />
      <Badge href={app.appStore} icon={<AppleIcon />} top="Download on the" bottom="App Store" label={`Download ${app.name} on the App Store`} />
    </div>
  );
}
