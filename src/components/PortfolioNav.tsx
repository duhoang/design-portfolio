import { Link } from 'react-router-dom';

export default function PortfolioNav() {
  return (
    <Link to="/" className="page-nav" aria-label="Back to home">
      <span />
      <div className="avatar">
        <img src="/img/me-2021.png" alt="Du Hoang" />
      </div>
    </Link>
  );
}
