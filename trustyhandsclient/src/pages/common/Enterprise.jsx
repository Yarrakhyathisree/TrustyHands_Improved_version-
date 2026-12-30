import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchServicesCatalog } from "../../utils/servicesCatalog";
import "../../styles/Enterprise.css";

const Enterprise = () => {
  const [catalog, setCatalog] = useState(null);

  useEffect(() => {
    fetchServicesCatalog().then(setCatalog);
  }, []);

  const enterprise = catalog?.enterprise;
  const packages = enterprise?.packages || [];
  const packageComparison = enterprise?.packageComparison || [];
  const offers = enterprise?.offers || [];
  const metrics = enterprise?.metrics || [];
  const premiumHighlights = enterprise?.premiumHighlights || [];
  const dailyPrograms = enterprise?.dailyPrograms || [];
  const certifications = enterprise?.certifications || [];
  const industries = enterprise?.industries || [];

  return (
    <div className="ent-page">
      <section className="ent-hero">
        <div className="container ent-hero-inner">
          <span className="ent-badge">Enterprise Edition · Premium Ready</span>
          <h1>TrustyHands for Business</h1>
          <p>
            Sell-ready service operations for companies — certified catalog,
            daily official routines, premium SLAs, AMC contracts and
            enterprise offers built for real-world deployment.
          </p>
          <div className="ent-hero-actions">
            <Link to="/contact" className="ent-btn ent-btn-primary">
              Request Enterprise Demo
            </Link>
            <Link to="/services" className="ent-btn ent-btn-outline">
              View Full Catalog
            </Link>
          </div>
          {catalog && (
            <div className="ent-hero-stats">
              <span><strong>{catalog.total}</strong> certified services</span>
              <span><strong>{dailyPrograms.length}</strong> daily programs</span>
              <span><strong>{enterprise?.b2bCount}</strong> B2B offerings</span>
            </div>
          )}
        </div>
      </section>

      {metrics.length > 0 && (
        <section className="ent-metrics-bar">
          <div className="container ent-metrics-grid">
            {metrics.map((metric) => (
              <div key={metric.label} className="ent-metric-item">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {offers.length > 0 && (
        <section className="ent-section">
          <div className="container">
            <div className="ent-section-header">
              <h2>Active enterprise offers</h2>
              <p>Commercial incentives for new AMC and multi-location deployments.</p>
            </div>
            <div className="ent-offers-grid">
              {offers.map((offer) => (
                <article key={offer.id} className="ent-offer-card">
                  <span className="ent-offer-badge">{offer.badge}</span>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                  <div className="ent-offer-footer">
                    <span className="ent-offer-savings">{offer.savings}</span>
                    <span className="ent-offer-valid">Valid till {offer.validUntil}</span>
                  </div>
                  <Link to="/contact" className="ent-offer-cta">
                    {offer.cta} <i className="fas fa-arrow-right"></i>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="ent-section ent-section-alt">
        <div className="container">
          <div className="ent-section-header">
            <h2>Premium & enterprise plans</h2>
            <p>Transparent tiers from SME starter to full enterprise command.</p>
          </div>
          <div className="ent-packages-grid">
            {packages.map((pkg) => (
              <article
                key={pkg.id}
                className={`ent-package-card ${
                  pkg.badge === "Most Popular" ? "featured" : ""
                } ${pkg.tier === "Premium" || pkg.tier === "Enterprise" ? "premium" : ""}`}
              >
                {pkg.badge && <span className="ent-package-badge">{pkg.badge}</span>}
                <span className="ent-package-id">{pkg.id}</span>
                <h3>{pkg.name}</h3>
                <p className="ent-package-tier">{pkg.tier} Tier</p>
                <p className="ent-package-price">{pkg.priceLabel}</p>
                <p className="ent-package-subtitle">{pkg.subtitle}</p>
                {pkg.newMemberTrial && (
                  <p className="ent-package-trial">
                    <i className="fas fa-gift"></i> {pkg.newMemberTrial} for new
                    members
                  </p>
                )}
                <ul>
                  {pkg.features.map((feature) => (
                    <li key={feature}>
                      <i className="fas fa-check"></i> {feature}
                    </li>
                  ))}
                </ul>
                <p className="ent-package-billing">{pkg.billing}</p>
                <Link to="/contact" className="ent-package-btn">
                  Get {pkg.name}
                </Link>
              </article>
            ))}
          </div>

          {packageComparison.length > 0 && (
            <div className="ent-comparison-wrap">
              <h3 className="ent-comparison-title">Plan comparison</h3>
              <div className="ent-comparison-table-scroll">
                <table className="ent-comparison-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Business Starter</th>
                      <th>Growth AMC</th>
                      <th>Premium Plus</th>
                      <th>Enterprise Command</th>
                    </tr>
                  </thead>
                  <tbody>
                    {packageComparison.map((row) => (
                      <tr
                        key={row.feature}
                        className={row.highlight ? "ent-comparison-highlight" : ""}
                      >
                        <td>{row.feature}</td>
                        <td>{row.starter}</td>
                        <td>{row.growth}</td>
                        <td>{row.premium}</td>
                        <td>{row.enterprise}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {premiumHighlights.length > 0 && (
        <section className="ent-section">
          <div className="container">
            <div className="ent-section-header">
              <h2>Why clients upgrade to Premium</h2>
            </div>
            <div className="ent-value-grid">
              {premiumHighlights.map((item) => (
                <article key={item.title} className="ent-value-card ent-premium-card">
                  <i className={`fas ${item.icon}`}></i>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {dailyPrograms.length > 0 && (
        <section className="ent-section ent-section-alt">
          <div className="container">
            <div className="ent-section-header">
              <h2>Daily official operation programs</h2>
              <p>
                Pre-defined SOP-based routines companies need every business day —
                each with a unique SVC code and compliance standard.
              </p>
            </div>
            <div className="ent-daily-grid">
              {dailyPrograms.map((program) => (
                <article key={program.id} className="ent-daily-card">
                  <div className="ent-daily-card-top">
                    <i className={`fas ${program.icon}`}></i>
                    <span className="ent-daily-code">{program.code}</span>
                  </div>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <div className="ent-daily-tags">
                    <span className="ent-daily-frequency">{program.frequency}</span>
                    <span>{program.slaTier}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="ent-daily-cta-wrap">
              <Link to="/services" className="ent-btn ent-btn-primary">
                Browse All Daily Programs
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="ent-section">
        <div className="container">
          <div className="ent-section-header">
            <h2>Why companies choose TrustyHands</h2>
          </div>
          <div className="ent-value-grid">
            {[
              { icon: "fa-certificate", title: "Certified Catalog", text: "Every service has SVC code, SLA tier and contract type." },
              { icon: "fa-file-contract", title: "AMC Ready", text: "Annual contracts with governance and renewal workflows." },
              { icon: "fa-clock", title: "SLA Governance", text: "Standard, priority and critical tiers with accountability." },
              { icon: "fa-chart-line", title: "Audit Reporting", text: "Digital logs for procurement, finance and compliance teams." },
            ].map((item) => (
              <article key={item.title} className="ent-value-card">
                <i className={`fas ${item.icon}`}></i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ent-section ent-section-alt">
        <div className="container">
          <div className="ent-section-header">
            <h2>Industries we serve</h2>
          </div>
          <div className="ent-industry-grid">
            {industries.map((industry) => (
              <span key={industry} className="ent-industry-chip">{industry}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="ent-section">
        <div className="container">
          <div className="ent-section-header">
            <h2>Compliance & governance</h2>
          </div>
          <div className="ent-compliance-grid">
            {certifications.map((item) => (
              <div key={item} className="ent-compliance-item">
                <i className="fas fa-shield-halved"></i>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ent-cta">
        <div className="container ent-cta-inner">
          <h2>Ready to sell TrustyHands inside your organization?</h2>
          <p>
            Book a demo for AMC rollout, daily operations deployment or premium
            enterprise onboarding with our sales team.
          </p>
          <Link to="/contact" className="ent-btn ent-btn-primary">
            Contact Enterprise Sales
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Enterprise;
