import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="section-kicker">A scent out of reach</p>
      <h1 className="mt-4 font-serif text-5xl text-ink sm:text-6xl">404</h1>
      <p className="mt-5 max-w-md text-base leading-7 text-muted">
        This page seems to have drifted away. Let’s find your way back to something lovely.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link to="/" className="btn-primary">
          Go to home
        </Link>
        <Link to="/products" className="btn-secondary">
          Explore fragrances
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
