import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="container page">
      <div className="row">
        <div className="col-md-8 offset-md-2 col-xs-12">
          <h1>Page not found</h1>
          <p>The page you requested does not exist.</p>
          <Link to="/">Return to the home page</Link>
        </div>
      </div>
    </main>
  );
}
