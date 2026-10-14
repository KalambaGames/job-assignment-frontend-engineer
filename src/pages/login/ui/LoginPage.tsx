export function LoginPage() {
  return (
    <div className="auth-page">
      <div className="container page">
        <div className="row">
          <div className="col-md-6 offset-md-3 col-xs-12">
            <h1 className="text-xs-center">Sign in</h1>

            <form onSubmit={event => event.preventDefault()}>
              <fieldset className="form-group">
                <label className="sr-only" htmlFor="email">
                  Email
                </label>
                <input
                  className="form-control form-control-lg"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  required
                />
              </fieldset>
              <fieldset className="form-group">
                <label className="sr-only" htmlFor="password">
                  Password
                </label>
                <input
                  className="form-control form-control-lg"
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  required
                />
              </fieldset>
              <button className="btn btn-lg btn-primary pull-xs-right" type="submit">
                Sign in
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
