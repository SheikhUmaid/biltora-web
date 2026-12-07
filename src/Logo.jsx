import { Link } from 'react-router-dom';

export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="logo" aria-label="Biltora home">
      <img src="/favicon.svg" alt="" width="36" height="36" />
      <span>Biltora</span>
    </Link>
  );
}
