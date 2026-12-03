
import { useState } from "react";
import "./signup.css";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    alert("Signup UI completed! Backend integration is pending.");
  };

  return (
    <main className="hyd-signup">
      <section className="hyd-auth-card">

        {/* LEFT BRAND SECTION */}
        <div className="hyd-brand-panel">
          <div className="hyd-brand">
            <span className="hyd-brand-icon">✿</span>
            <span>hydorganic</span>
          </div>

          <span className="hyd-tagline">
            GROW NATURALLY. LIVE HEALTHILY.
          </span>

          <div className="hyd-brand-content">
            <span className="hyd-eyebrow">WELCOME TO HYDORGANIC</span>

            <h1>
              A healthier
              <br />
              tomorrow starts
              <br />
              <span>with nature.</span>
            </h1>

            <p>
              Discover a better way to connect with nature,
              sustainable living and fresh beginnings.
            </p>

            <div className="hyd-benefits">
              <div><span>✓</span> Nature inspired living</div>
              <div><span>✓</span> Sustainable choices</div>
              <div><span>✓</span> A greener tomorrow</div>
            </div>
          </div>

          <div className="hyd-brand-footer">
            ROOTED IN NATURE · MADE FOR YOU
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="hyd-form-panel">
          <div className="hyd-form-wrapper">

            <div className="hyd-mobile-logo">
              ✿ hydorganic
            </div>

            <div className="hyd-form-heading">
              <span className="hyd-small-label">GET STARTED</span>
              <h2>Create your account</h2>
              <p>Join us and grow towards a greener lifestyle.</p>
            </div>

            <form onSubmit={handleSubmit} className="hyd-form">

              <div className="hyd-field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="hyd-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="hyd-field">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  pattern="[6-9][0-9]{9}"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="hyd-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  minLength="8"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="hyd-field">
                <label htmlFor="confirmPassword">Confirm password</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && <p className="hyd-error">{error}</p>}

              <button className="hyd-submit" type="submit">
                Create account <span>→</span>
              </button>

              <p className="hyd-login-text">
                Already have an account?
                <a href="/login"> Sign in</a>
              </p>
            </form>

            <div className="hyd-form-bottom">
              Growing together, naturally <span>✿</span>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
