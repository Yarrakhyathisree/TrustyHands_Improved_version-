import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../styles/HowItWorks.css";

const BEGINNER_GUIDES = {
  customer: {
    title: "First time booking a service?",
    subtitle: "Follow these steps inside the app — no experience needed.",
    tip: "New members: register with your phone number to unlock the 6-month free trial.",
    steps: [
      {
        num: 1,
        action: "Open the website",
        detail: "Go to TrustyHands in your browser. Use the top menu to explore Services or How It Works before signing up.",
        where: "Home page",
        icon: "fa-globe",
      },
      {
        num: 2,
        action: "Click Sign Up",
        detail: "Select Sign Up in the navigation bar. Enter your full name, email, password, date of birth, and gender.",
        where: "Nav bar → Sign Up",
        icon: "fa-user-plus",
        link: { to: "/register", label: "Go to Sign Up" },
      },
      {
        num: 3,
        action: "Choose Customer role",
        detail: "On the registration form, select Customer (not Worker). Click Continue to go to the profile details page.",
        where: "Register page · Step 1",
        icon: "fa-user",
      },
      {
        num: 4,
        action: "Add phone & address",
        detail: "Enter your phone number, full address, city, state, and pin code. Submit to create your account — you'll land on the Customer Dashboard automatically.",
        where: "Customer Details · Step 2",
        icon: "fa-location-dot",
      },
      {
        num: 5,
        action: "Open Search Services",
        detail: "In the left sidebar, click Search Services. Browse categories or type a service name (e.g. Plumbing, AC Service).",
        where: "Dashboard → Search Services",
        icon: "fa-search",
      },
      {
        num: 6,
        action: "Pick a verified worker",
        detail: "View worker profiles with skills, ratings, and availability. Click Book Now on the professional you prefer.",
        where: "Search Services tab",
        icon: "fa-hard-hat",
      },
      {
        num: 7,
        action: "Confirm your booking",
        detail: "Choose date, time, and service location in the booking popup. Submit — your request is sent to the worker.",
        where: "Booking modal",
        icon: "fa-calendar-plus",
      },
      {
        num: 8,
        action: "Track & review",
        detail: "Check My Bookings for status updates. After the job is done, open My Reviews to rate your experience.",
        where: "Dashboard → My Bookings / My Reviews",
        icon: "fa-star",
      },
    ],
    loginSteps: [
      "Click Login in the top menu.",
      "Choose Email & Password or Phone Only tab.",
      "Select Customer as your role.",
      "Enter credentials and click Log In — you return to your dashboard.",
    ],
  },
  worker: {
    title: "First time joining as a worker?",
    subtitle: "Step-by-step from sign-up to your first job on TrustyHands.",
    tip: "Select skills only from the official catalog — admin approval is required before you receive bookings.",
    steps: [
      {
        num: 1,
        action: "Click Sign Up",
        detail: "Open Sign Up from the navigation. Fill in your basic account details on step one.",
        where: "Nav bar → Sign Up",
        icon: "fa-user-plus",
        link: { to: "/register", label: "Go to Sign Up" },
      },
      {
        num: 2,
        action: "Select Worker role",
        detail: "Choose Worker (not Customer) and continue to the worker profile form.",
        where: "Register page · Step 1",
        icon: "fa-hard-hat",
      },
      {
        num: 3,
        action: "Complete worker profile",
        detail: "Add experience, select certified skills from the dropdown, upload a profile photo, and submit your application.",
        where: "Worker Details · Step 2",
        icon: "fa-id-card",
      },
      {
        num: 4,
        action: "Wait for admin approval",
        detail: "Your profile is reviewed by TrustyHands admin. You cannot receive jobs until status shows Approved.",
        where: "Admin review (1–2 business days)",
        icon: "fa-hourglass-half",
      },
      {
        num: 5,
        action: "Log in to Worker Dashboard",
        detail: "Use Login → select Worker role. After approval, you'll see Home, Job Requests, My Jobs, Reviews, and Profile tabs.",
        where: "Nav bar → Login",
        icon: "fa-table-columns",
        link: { to: "/login", label: "Go to Login" },
      },
      {
        num: 6,
        action: "Accept job requests",
        detail: "Open Job Requests in the sidebar. Review customer bookings and accept jobs that match your skills.",
        where: "Dashboard → Job Requests",
        icon: "fa-bell",
      },
      {
        num: 7,
        action: "Complete the service",
        detail: "Visit the customer location on the agreed date. Mark the job complete when finished.",
        where: "Dashboard → My Jobs",
        icon: "fa-check-circle",
      },
      {
        num: 8,
        action: "Build your reputation",
        detail: "Great service earns positive reviews. Higher ratings help you get more bookings on the platform.",
        where: "Dashboard → Reviews",
        icon: "fa-chart-line",
      },
    ],
    loginSteps: [
      "Click Login and select Worker role.",
      "Use email + password or phone-only login after registration.",
      "If you see 'Waiting for admin approval', your profile is still under review.",
    ],
  },
};

const ROLES = [
  { key: "customer", label: "Customers", icon: "fa-user" },
  { key: "worker", label: "Workers", icon: "fa-hard-hat" },
  { key: "enterprise", label: "Businesses", icon: "fa-building" },
];

const PROCESS_FLOWS = {
  customer: {
    badge: "B2C · Certified Booking",
    title: "Book trusted services in four simple steps",
    subtitle:
      "From sign-up to service completion — a clear, verified journey designed for homes and individuals.",
    steps: [
      {
        step: "01",
        icon: "fa-user-check",
        title: "Create your account",
        desc: "Register in minutes with email or phone. New members enjoy a 6-month free trial when signing up with a mobile number.",
        tag: "Free trial eligible",
      },
      {
        step: "02",
        icon: "fa-list-check",
        title: "Browse certified services",
        desc: "Explore 130+ official services — each with a unique SVC code, category, and background-verified professional.",
        tag: "133+ SVC codes",
      },
      {
        step: "03",
        icon: "fa-calendar-check",
        title: "Book & confirm",
        desc: "Select your service, pick a date and time, and receive booking confirmation with clear next steps.",
        tag: "Same-day available",
      },
      {
        step: "04",
        icon: "fa-star-half-stroke",
        title: "Service delivered & reviewed",
        desc: "Your professional arrives as scheduled. After completion, leave a rating to help maintain platform quality.",
        tag: "Quality assured",
      },
    ],
    cta: { primary: { to: "/register", label: "Create free account" }, secondary: { to: "/services", label: "View service catalog" } },
  },
  worker: {
    badge: "Workforce · Verified Professionals",
    title: "Start earning on a certified platform",
    subtitle:
      "Join a governed marketplace where skills are validated, jobs are tracked, and reputation is built transparently.",
    steps: [
      {
        step: "01",
        icon: "fa-id-card",
        title: "Register & build profile",
        desc: "Sign up as a worker, add your experience, and select skills from our official service catalog.",
        tag: "Official catalog only",
      },
      {
        step: "02",
        icon: "fa-shield-halved",
        title: "Verification & approval",
        desc: "Complete identity and background checks. Admin reviews your profile before you go live on the platform.",
        tag: "Admin verified",
      },
      {
        step: "03",
        icon: "fa-bell",
        title: "Receive job requests",
        desc: "Once approved, customers can find and book you. Accept requests that match your skills and availability.",
        tag: "Real bookings",
      },
      {
        step: "04",
        icon: "fa-chart-line",
        title: "Deliver & grow reputation",
        desc: "Complete jobs professionally, collect reviews, and grow your standing as a trusted TrustyHands partner.",
        tag: "Ratings & reviews",
      },
    ],
    cta: { primary: { to: "/register", label: "Apply as a worker" }, secondary: { to: "/login", label: "Worker login" } },
  },
  enterprise: {
    badge: "B2B · Enterprise Edition",
    title: "Deploy facility & product operations at scale",
    subtitle:
      "For product companies and multi-site organizations — AMC contracts, daily programs, and SLA-governed service delivery.",
    steps: [
      {
        step: "01",
        icon: "fa-handshake",
        title: "Request enterprise demo",
        desc: "Speak with our sales team to map your facilities, product ops, or daily routines to the TrustyHands catalog.",
        tag: "Free catalog mapping",
      },
      {
        step: "02",
        icon: "fa-sitemap",
        title: "Catalog & SLA setup",
        desc: "We configure SVC codes, SLA tiers, approval workflows, and reporting aligned to your procurement standards.",
        tag: "ISO-aligned process",
      },
      {
        step: "03",
        icon: "fa-calendar-day",
        title: "Launch programs",
        desc: "Roll out housekeeping, product ops, field service, or daily facility programs across one or many locations.",
        tag: "Multi-site ready",
      },
      {
        step: "04",
        icon: "fa-file-lines",
        title: "Govern, audit & renew",
        desc: "Track SLAs on dashboards, receive GST-ready invoices, and run quarterly business reviews with your account manager.",
        tag: "Board-ready reports",
      },
    ],
    cta: { primary: { to: "/enterprise", label: "View enterprise plans" }, secondary: { to: "/contact", label: "Contact sales" } },
  },
};

const TRUST_PILLARS = [
  { icon: "fa-certificate", title: "Certified catalog", desc: "Every service carries an official SVC code and compliance tag." },
  { icon: "fa-user-shield", title: "Verified workforce", desc: "Background checks and skill validation before going live." },
  { icon: "fa-file-contract", title: "Governed SLAs", desc: "Standard, priority, and critical response tiers for business clients." },
  { icon: "fa-lock", title: "Secure accounts", desc: "Email or phone login with role-based access and session protection." },
];

const BENEFITS = [
  { icon: "fa-gift", title: "6-month free trial", desc: "New customer members who register with a phone number get extended free access." },
  { icon: "fa-mobile-screen", title: "Phone-only login", desc: "Sign in quickly with your registered mobile number — no password required." },
  { icon: "fa-hand-holding-usd", title: "Transparent pricing", desc: "Agree on service cost upfront directly with your professional — no hidden platform fees." },
  { icon: "fa-headset", title: "Dedicated support", desc: "Help when you need it — from booking questions to enterprise escalations." },
];

const FAQS = [
  {
    question: "How do I book a service as a customer?",
    answer:
      "Create an account, browse our certified service catalog, select a service, and submit a booking with your preferred date and time. You'll receive confirmation once a professional accepts your request.",
  },
  {
    question: "Can I log in with just my phone number?",
    answer:
      "Yes. On the login page, choose the Phone Only tab, enter your registered 10-digit number, select your role, and sign in — no password needed.",
  },
  {
    question: "What is the 6-month free trial for new members?",
    answer:
      "New customers who sign up with a phone number receive 6 months of free platform access to explore booking, manage services, and use premium features at no cost during the trial period.",
  },
  {
    question: "How does a worker get approved on the platform?",
    answer:
      "Workers register, complete their profile with skills from the official catalog, and submit for review. An admin verifies credentials before the profile goes live and can receive bookings.",
  },
  {
    question: "Does TrustyHands support businesses and product companies?",
    answer:
      "Yes. Our Enterprise edition covers facility management, daily operations, product assembly, QA, field service, returns, and more — with AMC contracts, SLAs, and multi-site deployment.",
  },
  {
    question: "How does payment work?",
    answer:
      "Service payments are agreed directly between you and the professional before work begins. TrustyHands coordinates booking and quality — payment terms are transparent and mutually confirmed.",
  },
];

const HowItWorks = () => {
  const [activeRole, setActiveRole] = useState("customer");
  const [beginnerRole, setBeginnerRole] = useState("customer");
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const flow = PROCESS_FLOWS[activeRole];
  const beginner = BEGINNER_GUIDES[beginnerRole];

  return (
    <>
      <section className="hiw-hero-section">
        <div className="container hiw-hero-inner">
          <span className="hiw-hero-badge">Official Platform Guide · v2026.4</span>
          <h1>How TrustyHands Works</h1>
          <p>
            A certified service marketplace for customers, professionals, and
            enterprises — simple to use, governed to enterprise standards.
          </p>
          <div className="hiw-hero-stats">
            <div className="hiw-stat">
              <strong>133+</strong>
              <span>Certified services</span>
            </div>
            <div className="hiw-stat">
              <strong>3</strong>
              <span>User pathways</span>
            </div>
            <div className="hiw-stat">
              <strong>100%</strong>
              <span>Verified onboarding</span>
            </div>
          </div>
        </div>
      </section>

      <section className="hiw-beginner-section">
        <div className="container">
          <div className="hiw-beginner-header">
            <span className="hiw-beginner-badge">
              <i className="fas fa-seedling"></i> Beginner's guide
            </span>
            <h2 className="section-title">Step-by-step: how to use the app</h2>
            <p className="hiw-section-description">
              Never used TrustyHands before? Start here — every click and screen
              explained in plain language.
            </p>
          </div>

          <div className="hiw-beginner-tabs">
            <button
              type="button"
              className={`hiw-beginner-tab ${beginnerRole === "customer" ? "active" : ""}`}
              onClick={() => setBeginnerRole("customer")}
            >
              <i className="fas fa-user"></i> I'm a customer
            </button>
            <button
              type="button"
              className={`hiw-beginner-tab ${beginnerRole === "worker" ? "active" : ""}`}
              onClick={() => setBeginnerRole("worker")}
            >
              <i className="fas fa-hard-hat"></i> I'm a worker
            </button>
          </div>

          <div className="hiw-beginner-panel">
            <div className="hiw-beginner-intro">
              <div>
                <h3>{beginner.title}</h3>
                <p>{beginner.subtitle}</p>
              </div>
              <div className="hiw-beginner-tip">
                <i className="fas fa-lightbulb"></i>
                <span>{beginner.tip}</span>
              </div>
            </div>

            <ol className="hiw-beginner-steps">
              {beginner.steps.map((step) => (
                <li key={step.num} className="hiw-beginner-step">
                  <div className="hiw-beginner-step-num">{step.num}</div>
                  <div className="hiw-beginner-step-body">
                    <div className="hiw-beginner-step-top">
                      <span className="hiw-beginner-where">
                        <i className={`fas ${step.icon}`}></i> {step.where}
                      </span>
                    </div>
                    <h4>{step.action}</h4>
                    <p>{step.detail}</p>
                    {step.link && (
                      <Link to={step.link.to} className="hiw-beginner-link">
                        {step.link.label} <i className="fas fa-arrow-right"></i>
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="hiw-beginner-login-box">
              <h4>
                <i className="fas fa-right-to-bracket"></i> Already have an
                account? Log in this way
              </h4>
              <ul>
                {beginner.loginSteps.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <Link to="/login" className="btn btn-primary hiw-beginner-login-btn">
                Go to Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hiw-trust-bar">
        <div className="container hiw-trust-grid">
          {TRUST_PILLARS.map((item) => (
            <div key={item.title} className="hiw-trust-item">
              <i className={`fas ${item.icon}`}></i>
              <div>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="hiw-section">
        <div className="container">
          <div className="hiw-section-head">
            <h2 className="section-title">Platform overview by role</h2>
            <p className="hiw-section-description">
              Once you're familiar with the basics above, here's the official
              four-step journey for each type of user.
            </p>
          </div>

          <div className="hiw-role-tabs">
            {ROLES.map((role) => (
              <button
                key={role.key}
                type="button"
                className={`hiw-role-tab ${activeRole === role.key ? "active" : ""}`}
                onClick={() => setActiveRole(role.key)}
              >
                <i className={`fas ${role.icon}`}></i>
                {role.label}
              </button>
            ))}
          </div>

          <div className="hiw-flow-panel">
            <div className="hiw-flow-header">
              <span className="hiw-flow-badge">{flow.badge}</span>
              <h3>{flow.title}</h3>
              <p>{flow.subtitle}</p>
            </div>

            <div className="hiw-timeline">
              {flow.steps.map((item, index) => (
                <article key={item.step} className="hiw-timeline-step">
                  <div className="hiw-timeline-marker">
                    <span className="hiw-timeline-num">{item.step}</span>
                    {index < flow.steps.length - 1 && (
                      <span className="hiw-timeline-line" aria-hidden="true"></span>
                    )}
                  </div>
                  <div className="hiw-timeline-card">
                    <div className="hiw-timeline-icon">
                      <i className={`fas ${item.icon}`}></i>
                    </div>
                    <div className="hiw-timeline-body">
                      <span className="hiw-timeline-tag">{item.tag}</span>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="hiw-flow-actions">
              <Link to={flow.cta.primary.to} className="btn btn-primary">
                {flow.cta.primary.label}
              </Link>
              <Link to={flow.cta.secondary.to} className="btn btn-outline">
                {flow.cta.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hiw-benefits">
        <div className="container">
          <h2 className="section-title">Why users choose TrustyHands</h2>
          <p className="hiw-section-description">
            Built for clarity, trust, and scale — from your first booking to
            enterprise-wide deployment.
          </p>
          <div className="hiw-benefits-grid">
            {BENEFITS.map((benefit) => (
              <article key={benefit.title} className="hiw-benefit-card">
                <div className="hiw-benefit-icon">
                  <i className={`fas ${benefit.icon}`}></i>
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hiw-cta">
        <div className="container">
          <span className="hiw-cta-badge">Ready when you are</span>
          <h2>Start with the pathway that fits you</h2>
          <p>
            Join customers booking certified services, professionals building
            their reputation, or businesses deploying enterprise programs.
          </p>
          <div className="hiw-cta-buttons">
            <Link to="/register" className="btn btn-secondary">
              Get started free
            </Link>
            <Link to="/enterprise" className="btn btn-darker">
              Explore enterprise
            </Link>
          </div>
        </div>
      </section>

      <section className="hiw-faqs">
        <div className="container">
          <h2 className="section-title">Frequently asked questions</h2>
          <p className="hiw-section-description">
            Clear answers to the most common questions about using TrustyHands.
          </p>
          <div className="hiw-faq-container">
            {FAQS.map((faq, idx) => (
              <div
                key={faq.question}
                className={`hiw-faq-item ${activeFaq === idx ? "open" : ""}`}
              >
                <button
                  type="button"
                  className="hiw-faq-question"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  aria-expanded={activeFaq === idx}
                >
                  <span>{faq.question}</span>
                  <i
                    className={`fas fa-chevron-down ${activeFaq === idx ? "rotate" : ""}`}
                  ></i>
                </button>
                <div
                  className={`hiw-faq-answer ${activeFaq === idx ? "active" : ""}`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
