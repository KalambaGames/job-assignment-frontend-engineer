import { Link } from "react-router-dom";

function ArticleActions() {
  return (
    <div className="article-meta">
      <Link to="/profile/ericsimmons">
        <img src="http://i.imgur.com/Qr71crq.jpg" alt="Eric Simons" />
      </Link>
      <div className="info">
        <Link to="/profile/ericsimmons" className="author">
          Eric Simons
        </Link>
        <span className="date">January 20th</span>
      </div>
      <button className="btn btn-sm btn-outline-secondary" type="button">
        <i className="ion-plus-round" aria-hidden="true" />
        &nbsp; Follow Eric Simons
      </button>
      &nbsp;&nbsp;
      <button className="btn btn-sm btn-outline-primary" type="button">
        <i className="ion-heart" aria-hidden="true" />
        &nbsp; Favorite Post <span className="counter">(29)</span>
      </button>
    </div>
  );
}

export function ArticlePage() {
  return (
    <div className="article-page">
      <div className="banner">
        <div className="container">
          <h1>How to build webapps that scale</h1>
          <ArticleActions />
        </div>
      </div>

      <div className="container page">
        <div className="row article-content">
          <div className="col-md-12">
            <p>Web development technologies have evolved at an incredible clip over the past few years.</p>
            <h2 id="introducing-ionic">Introducing RealWorld.</h2>
            <p>It&lsquo;s a great solution for learning how other frameworks work.</p>
          </div>
        </div>

        <hr />

        <div className="article-actions">
          <ArticleActions />
        </div>
      </div>
    </div>
  );
}
