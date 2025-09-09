import React, { useState } from 'react';
import './GovernmentBenficiaries.css'; // Make sure to copy the CSS rules from your HTML into this file

// --- Placeholder: Simulate fetching schemes from an API ---
function fetchSchemes({ state, land, crops, category }) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const allSchemes = [
        {
          name: "PM-Kisan Samman Nidhi",
          desc: "Direct income support for small and marginal farmers.",
          benefits: ["₹6,000/year in 3 installments", "Direct bank transfer"],
          criteria: "Small/marginal farmers with up to 2 hectares.",
          deadline: "31 Dec 2025",
          link: "https://pmkisan.gov.in/",
          states: ["All"],
          categories: ["small", "marginal"]
        },
        {
          name: "Pradhan Mantri Fasal Bima Yojana",
          desc: "Crop insurance scheme for protection against crop loss.",
          benefits: ["Low premium insurance", "Coverage for natural calamities"],
          criteria: "All farmers growing notified crops.",
          deadline: "15 July 2025",
          link: "https://pmfby.gov.in/",
          states: ["All"],
          categories: ["small", "marginal", "organic", "tenant"]
        },
        {
          name: "Organic Farming Promotion Scheme",
          desc: "Support for organic farmers with training and subsidies.",
          benefits: ["Subsidy on organic inputs", "Training programs"],
          criteria: "Certified organic farmers.",
          deadline: "30 Sep 2025",
          link: "#",
          states: ["Assam", "Punjab"],
          categories: ["organic"]
        },
        {
          name: "Tenant Farmer Credit Scheme",
          desc: "Credit access for tenant farmers.",
          benefits: ["Easy loan access", "Lower interest rates"],
          criteria: "Registered tenant farmers.",
          deadline: "31 Mar 2026",
          link: "#",
          states: ["Karnataka", "Maharashtra"],
          categories: ["tenant"]
        }
      ];

      const filtered = allSchemes.filter(s =>
        (s.states.includes("All") || s.states.includes(state)) &&
        s.categories.includes(category)
      );
      resolve(filtered);
    }, 1200);
  });
}

export default function GovernmentBeneficiaries() {
  const [modalOpen, setModalOpen] = useState(false);
  const [formValues, setFormValues] = useState({ state: '', land: '', crops: [], category: '' });
  const [error, setError] = useState('');
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(false);

  const openModal = () => {
    setFormValues({ state: '', land: '', crops: [], category: '' });
    setError('');
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const handleChange = (e) => {
    const { name, value, options } = e.target;
    if (options) {
      // multi-select
      const selected = Array.from(options)
        .filter(opt => opt.selected)
        .map(opt => opt.value);
      setFormValues(v => ({ ...v, [name]: selected }));
    } else {
      setFormValues(v => ({ ...v, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { state, land, crops, category } = formValues;
    setError('');
    setSchemes([]);

    if (!state || !land || Number(land) <= 0 || crops.length === 0 || !category) {
      setError('Please fill in all fields correctly.');
      return;
    }

    setLoading(true);
    try {
      const results = await fetchSchemes({ state, land: Number(land), crops, category });
      setSchemes(results);
    } catch {
      setError('Failed to fetch schemes. Please try again.');
    } finally {
      setLoading(false);
      closeModal();
    }
  };

  return (
    <div className="container">
      <section className="hero">
        <h1 className="hero-title">Find Your Government Benefits</h1>
        <p className="hero-desc">
          Discover which government schemes you’re eligible for as a farmer. Get personalized results in seconds.
        </p>
        <button className="btn-primary" onClick={openModal} aria-haspopup="dialog">
          Check Your Eligibility
        </button>
      </section>

      {modalOpen && (
        <div className="modal-bg" role="dialog" aria-modal="true">
          <form className="modal" onSubmit={handleSubmit} autoComplete="off">
            <button type="button" className="modal-close" onClick={closeModal} aria-label="Close">
              &times;
            </button>
            <h2>Eligibility Check</h2>
            {error && <div className="error-msg">{error}</div>}

            <div className="form-group">
              <label htmlFor="state">State/District</label>
              <select id="state" name="state" value={formValues.state} onChange={handleChange} required>
                <option value="">Select State/District</option>
                <option value="Assam">Assam</option>
                <option value="Punjab">Punjab</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Karnataka">Karnataka</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="land">Landholding Size (in acres)</label>
              <input
                type="number"
                id="land"
                name="land"
                min="0"
                step="0.01"
                placeholder="e.g. 2.5"
                value={formValues.land}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="crops">Crop Type(s)</label>
              <select
                id="crops"
                name="crops"
                multiple
                className="multi-select"
                value={formValues.crops}
                onChange={handleChange}
                required
              >
                <option value="Rice">Rice</option>
                <option value="Wheat">Wheat</option>
                <option value="Cotton">Cotton</option>
                <option value="Sugarcane">Sugarcane</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Pulses">Pulses</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="category">Farmer Category</label>
              <select
                id="category"
                name="category"
                value={formValues.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="small">Small Farmer</option>
                <option value="marginal">Marginal Farmer</option>
                <option value="organic">Organic Farmer</option>
                <option value="tenant">Tenant Farmer</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">Show Schemes</button>
            </div>
          </form>
        </div>
      )}

      <section className="schemes-section">
        <h2>Eligible Schemes</h2>

        {loading && <div className="spinner" aria-label="Loading"></div>}

        {!loading && schemes.length === 0 && (
          <div className="schemes-empty">No schemes found for your criteria.</div>
        )}

        <div className="schemes-grid">
          {schemes.map((scheme, idx) => (
            <div key={idx} className="scheme-card">
              <div>
                <div className="scheme-title">{scheme.name}</div>
                <div className="scheme-desc">{scheme.desc}</div>
                <ul className="scheme-benefits">
                  {scheme.benefits.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                <div className="scheme-criteria"><strong>Eligibility:</strong> {scheme.criteria}</div>
                <div className="scheme-deadline"><strong>Deadline:</strong> {scheme.deadline}</div>
              </div>
              <a href={scheme.link} target="_blank" rel="noopener noreferrer" className="apply-btn">
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
