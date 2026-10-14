import { Link } from "react-router-dom";

const tags = ["programming", "javascript", "emberjs", "angularjs", "react", "mean", "node", "rails"];

export function HomePage() {
  return (
    <div className="home-page">
      <div className="banner">
        <div className="container">
          <h1 className="logo-font">conduit</h1>
          <p>A place to share your knowledge.</p>
        </div>
      </div>

      <div className="container page">
        <div className="row">
          <div className="col-md-9">
            <div className="feed-toggle">
              <ul className="nav nav-pills outline-active">
                <li className="nav-item">
                  <span className="nav-link active">Global Feed</span>
                </li>
              </ul>
            </div>

            <div className="article-preview">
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
                <button className="btn btn-outline-primary btn-sm pull-xs-right" type="button">
                  <i className="ion-heart" aria-hidden="true" /> 29
                </button>
              </div>
              <Link to="/articles/how-to-build-webapps-that-scale" className="preview-link">
                <h1>How to build webapps that scale</h1>
                <p>This is the description for the post.</p>
                <span>Read more...</span>
              </Link>
            </div>

            <div className="article-preview">
              <div className="article-meta">
                <Link to="/profile/albertpai">
                  <img src="http://i.imgur.com/N4VcUeJ.jpg" alt="Albert Pai" />
                </Link>
                <div className="info">
                  <Link to="/profile/albertpai" className="author">
                    Albert Pai
                  </Link>
                  <span className="date">January 20th</span>
                </div>
                <button className="btn btn-outline-primary btn-sm pull-xs-right" type="button">
                  <i className="ion-heart" aria-hidden="true" /> 32
                </button>
              </div>
              <Link to="/articles/the-song-you-wont-ever-stop-singing" className="preview-link">
                <h1>The song you won&lsquo;t ever stop singing. No matter how hard you try.</h1>
                <p>This is the description for the post.</p>
                <span>Read more...</span>
              </Link>
            </div>
          </div>

          <aside className="col-md-3" aria-label="Popular tags">
            <div className="sidebar">
              <p>Popular Tags</p>
              <div className="tag-list">
                {tags.map(tag => (
                  <span className="tag-pill tag-default" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
