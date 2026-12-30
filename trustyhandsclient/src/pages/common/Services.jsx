import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/Services.css";
import { getCategoryLabel } from "../../data/services";
import { fetchServicesCatalog } from "../../utils/servicesCatalog";

const testimonialsData = [
  {
    id: 1,
    icon: "fa-faucet",
    service: "Residential Plumbing",
    quote:
      "TrustyHands connected me with a verified plumber within 20 minutes on a Sunday emergency. The service was professional, transparent, and fully documented.",
    name: "Priya Sharma",
    role: "Homeowner, Hyderabad",
    initials: "PS",
  },
  {
    id: 2,
    icon: "fa-broom",
    service: "Residential Deep Cleaning",
    quote:
      "The certified cleaning team followed a clear checklist and left my apartment spotless. I now book monthly deep cleaning through the platform.",
    name: "Rahul Mehta",
    role: "Working Professional, Mumbai",
    initials: "RM",
  },
  {
    id: 3,
    icon: "fa-bolt",
    service: "Electrical Installation & Repair",
    quote:
      "The electrician was trade-verified, arrived on schedule, and completed switchboard upgrades with proper safety compliance. Excellent experience.",
    name: "Ananya Reddy",
    role: "Business Owner, Bengaluru",
    initials: "AR",
  },
];

const faqsData = [
  {
    id: 1,
    question: "Are all service professionals verified?",
    answer:
      "Yes. Every professional on TrustyHands completes identity verification, background screening, and skill validation before being listed under a certified service category.",
  },
  {
    id: 2,
    question: "How does payment work?",
    answer:
      "Payments are processed securely through the platform after service completion. We support UPI, debit/credit cards, and net banking with transparent pricing and no hidden charges.",
  },
  {
    id: 3,
    question: "Can I reschedule or cancel a booking?",
    answer:
      "Yes. Bookings can be rescheduled or cancelled up to 2 hours before the scheduled time directly from your customer dashboard.",
  },
  {
    id: 4,
    question: "What if I am not satisfied with the service?",
    answer:
      "TrustyHands provides a satisfaction guarantee. Report any issue within 24 hours and our support team will arrange a re-service or process a refund as per policy.",
  },
  {
    id: 5,
    question: "How is service quality maintained?",
    answer:
      "Each service has a unique catalog code, compliance standard, and post-service rating system to ensure accountability and consistent quality.",
  },
];

const ServiceCard = ({ service }) => (
  <article className="srv-service-card">
    <div className="srv-service-card-header">
      <div className="srv-service-icon-wrap">
        <i className={`fas ${service.icon}`}></i>
      </div>
      <div className="srv-service-header-meta">
        <span className="srv-service-code">{service.code}</span>
        <span className={`srv-segment-badge ${service.segment === "B2B" ? "b2b" : "b2c"}`}>
          {service.segment || "B2C"}
        </span>
      </div>
    </div>

    <div className="srv-service-card-body">
      <h3 className="srv-service-title">{service.title}</h3>
      <span className="srv-service-category">
        {getCategoryLabel(service.category)}
      </span>
      <p className="srv-service-desc">{service.description}</p>
      <div className="srv-service-meta-row">
        <span><i className="fas fa-truck"></i> {service.deliveryModel}</span>
        <span><i className="fas fa-clock"></i> {service.slaTier}</span>
        {service.frequency === "Daily" && (
          <span className="srv-daily-tag"><i className="fas fa-calendar-day"></i> Daily Program</span>
        )}
      </div>
    </div>

    <div className="srv-service-card-footer">
      <span className="srv-compliance-badge">
        <i className="fas fa-shield-halved"></i>
        {service.compliance}
      </span>
      <span className="srv-contract-badge">{service.contractType}</span>
    </div>
  </article>
);

const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSegment, setSelectedSegment] = useState("all");
  const [openFaq, setOpenFaq] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServicesCatalog()
      .then(setCatalog)
      .finally(() => setLoading(false));
  }, []);

  const services = catalog?.services || [];
  const categories = catalog?.categories || [];

  const filteredServices = useMemo(() => {
    let result = services;
    if (selectedCategory !== "all") {
      result = result.filter((service) => service.category === selectedCategory);
    }
    if (selectedSegment !== "all") {
      if (selectedSegment === "daily") {
        result = result.filter((service) => service.frequency === "Daily");
      } else {
        result = result.filter((service) => service.segment === selectedSegment);
      }
    }
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(
        (service) =>
          service.title.toLowerCase().includes(lowerSearch) ||
          service.description.toLowerCase().includes(lowerSearch) ||
          service.code.toLowerCase().includes(lowerSearch) ||
          getCategoryLabel(service.category).toLowerCase().includes(lowerSearch),
      );
    }
    return result;
  }, [selectedCategory, selectedSegment, searchTerm, services]);

  const groupedServices = useMemo(() => {
    if (selectedCategory !== "all" || selectedSegment !== "all" || searchTerm) return null;

    const groups = categories
      .filter((category) => category.key !== "all")
      .map((category) => ({
        ...category,
        services: filteredServices.filter(
          (service) => service.category === category.key,
        ),
      }))
      .filter((group) => group.services.length > 0);

    return groups.length > 0 ? groups : null;
  }, [categories, filteredServices, selectedCategory, selectedSegment, searchTerm]);

  const activeCategory = categories.find((cat) => cat.key === selectedCategory);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="srv-page">
      <section className="srv-hero-section">
        <div className="container srv-hero-content">
          <span className="srv-official-badge">Official Service Catalog</span>
          <h1>TrustyHands Certified Services</h1>
          <p>
            Professionally categorized, compliance-tagged services for consumers
            and enterprises — each with a unique SVC catalog code.
          </p>
          {catalog && (
            <div className="srv-catalog-meta">
              <span>
                <i className="fas fa-clipboard-check"></i> {catalog.total} services
              </span>
              <span>
                <i className="fas fa-building"></i>{" "}
                {catalog.enterprise?.b2bCount || 0} B2B services
              </span>
              <span>
                <i className="fas fa-layer-group"></i>{" "}
                {categories.length - 1} categories
              </span>
              <span>
                <i className="fas fa-code-branch"></i> v
                {catalog.platform.catalogVersion}
              </span>
            </div>
          )}
          <Link to="/enterprise" className="srv-enterprise-link">
            Explore Enterprise Solutions <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </section>

      <section className="srv-toolbar-section">
        <div className="container">
          <div className="srv-toolbar-panel">
            <div className="srv-toolbar-top">
              <div className="srv-search-box">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by service name, code, or category..."
                />
              </div>
              <div className="srv-results-summary">
                <strong>{filteredServices.length}</strong> of {services.length}{" "}
                services
              </div>
            </div>

            <div className="srv-category-block">
              <p className="srv-category-label">Market segment</p>
              <div className="srv-segment-tabs">
                {[
                  { key: "all", label: "All segments" },
                  { key: "B2C", label: "Consumer (B2C)" },
                  { key: "B2B", label: "Business (B2B)" },
                  { key: "daily", label: "Daily Programs" },
                ].map((segment) => (
                  <button
                    key={segment.key}
                    type="button"
                    className={`srv-segment-tab ${selectedSegment === segment.key ? "active" : ""}`}
                    onClick={() => setSelectedSegment(segment.key)}
                  >
                    {segment.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="srv-category-block">
              <p className="srv-category-label">Browse by category</p>
              <div className="srv-category-tabs">
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    className={`srv-category-tab ${selectedCategory === cat.key ? "active" : ""}`}
                    onClick={() => setSelectedCategory(cat.key)}
                    title={cat.description}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {activeCategory && selectedCategory !== "all" && (
              <p className="srv-category-description">{activeCategory.description}</p>
            )}
          </div>
        </div>
      </section>

      <section className="srv-catalog-section">
        <div className="container">
          {loading ? (
            <div className="srv-services-grid srv-loading-grid">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="srv-service-card srv-skeleton-card" />
              ))}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="srv-empty-state">
              <i className="fas fa-search"></i>
              <h3>No services found</h3>
              <p>Try a different search term or select another category.</p>
            </div>
          ) : groupedServices ? (
            <div className="srv-category-groups">
              {groupedServices.map((group) => (
                <div key={group.key} className="srv-category-group">
                  <div className="srv-category-group-header">
                    <div>
                      <h2>{group.label}</h2>
                      <p>{group.description}</p>
                    </div>
                    <span className="srv-group-count">
                      {group.services.length} services
                    </span>
                  </div>
                  <div className="srv-services-grid">
                    {group.services.map((service) => (
                      <ServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="srv-services-grid">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="srv-join-worker">
        <div className="container">
          <div className="srv-join-inner">
            <h2>Register as a Certified Service Provider</h2>
            <p>
              Join the TrustyHands professional network. Select an official
              service category, complete verification, and start receiving
              qualified bookings.
            </p>
            <a href="/register" className="srv-join-btn">
              Apply as Service Partner
            </a>
          </div>
        </div>
      </section>

      <section className="srv-testimonials">
        <div className="container">
          <div className="srv-section-header">
            <h2>Verified Customer Feedback</h2>
            <div className="srv-section-underline"></div>
          </div>
          <div className="srv-testimonial-container">
            {testimonialsData.map((t) => (
              <div key={t.id} className="srv-testimonial">
                <div className="srv-testimonial-header">
                  <i className={`fas ${t.icon}`}></i>
                  <strong>{t.service}</strong>
                </div>
                <p className="srv-testimonial-quote">"{t.quote}"</p>
                <div className="srv-client">
                  <div className="srv-client-avatar">{t.initials}</div>
                  <div className="srv-client-info">
                    <h4>{t.name}</h4>
                    <p>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="srv-faqs">
        <div className="container">
          <div className="srv-section-header">
            <h2>Service Policy & FAQs</h2>
            <div className="srv-section-underline"></div>
          </div>
          <div className="srv-faq-container">
            {faqsData.map((faq) => (
              <div key={faq.id} className="srv-faq-item">
                <div
                  className="srv-faq-question"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  <i
                    className={`fas fa-chevron-${openFaq === faq.id ? "up" : "down"}`}
                  ></i>
                </div>
                <div
                  className={`srv-faq-answer ${openFaq === faq.id ? "active" : ""}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
