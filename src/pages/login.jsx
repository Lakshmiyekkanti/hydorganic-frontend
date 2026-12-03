
import { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    // Backend authentication will be connected here.
    alert("Login UI completed! Backend integration is pending.");
  };

  return (
    <main className="hyd-login">
      <section className="hyd-login-card">

        {/* LEFT BRAND SECTION */}
        <div className="hyd-login-brand">
          <div className="hyd-login-logo">
            <span>✿</span> hydorganic
          </div>

          <span className="hyd-login-tagline">
            GROW NATURALLY. LIVE HEALTHILY.
          </span>

          <div className="hyd-login-content">
            <span className="hyd-login-eyebrow">
              WELCOME BACK
            </span>

            <h1>
              Nature is
              <br />
              calling you
              <br />
              <span>back.</span>
            </h1>

            <p>
              Continue your journey towards a greener,
              healthier and more sustainable lifestyle.
            </p>

            <div className="hyd-login-benefits">
              <div><span>✓</span> Your journey, your way</div>
              <div><span>✓</span> Stay connected with nature</div>
              <div><span>✓</span> Grow with Hydorganic</div>
            </div>
          </div>

          <div className="hyd-login-footer">
            ROOTED IN NATURE · MADE FOR YOU
          </div>
        </div>

        {/* RIGHT LOGIN FORM */}
        <div className="hyd-login-form-panel">
          <div className="hyd-login-form-wrapper">

            <div className="hyd-login-mobile-logo">
              ✿ hydorganic
            </div>

            <div className="hyd-login-heading">
              <span>WELCOME BACK</span>
              <h2>Sign in to your account</h2>
              <p>Enter your details to access your account.</p>
            </div>

            <form onSubmit={handleSubmit} className="hyd-login-form">

              <div className="hyd-login-field">
                <label htmlFor="login-email">
                  Email address
                </label>

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="hyd-login-field">
                <label htmlFor="login-password">
                  Password
                </label>

                <input
                  id="login-password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="hyd-forgot">
                <a href="/forgot-password">
                  Forgot password?
                </a>
              </div>

              {error && (
                <p className="hyd-login-error">{error}</p>
              )}

              <button type="submit" className="hyd-login-submit">
                Sign in <span>→</span>
              </button>

              <p className="hyd-create-account">
                Don't have an account?
                <Link to="/signup"> Create account</Link>
              </p>

            </form>

            <div className="hyd-login-bottom">
              Growing together, naturally <span>✿</span>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
