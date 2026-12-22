import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, color, motion, useScroll, useSpring } from "framer-motion";
import CeoPage from "./components/CeoPage";
import PeoplePage from "./components/PeoplePage";
// import React from "react";
import { MessageCircle } from "lucide-react";
import { useForm, ValidationError } from '@formspree/react';

import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  X,
  Search,
  Mail,
  CircleUserRound,
} from "lucide-react";
import { brand, services, projects as initialProjects } from "./data";

const RED = "#ed1018";
function Logo() {
  return (
    <Link className="med-logo" to="/">
      <img
        src="https://res.cloudinary.com/dzzl28aef/image/upload/v1796997159/MEDLANTIC_svfkjq.png"
        alt="Medlantic Communications Ltd"
      />
    </Link>
  );
}
function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}
function Header() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className={open ? "main-nav open" : "main-nav"}>
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/projects">Our Work</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/ceo">CEO Message</NavLink>
            <NavLink to="/team">Our Team</NavLink>
            <NavLink className="nav-admin" to="/admin">
              <CircleUserRound size={15} /> Admin
            </NavLink>
          </nav>
          <div className="header-actions">

            <NavLink className="red-pill desktop-pill"  to="/contact/#contact-form"> Get a quote <ArrowRight size={15} /></NavLink>
           
            <button
              className="menu-button"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <Progress />
      
      
    </>
  );
}
function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Logo />
          <p className="footer-lead">
            Ideas made visible. Quality made tangible.
          </p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link to="/services">Our services</Link>
          <Link to="/projects">Recent projects</Link>
          <Link to="/about">About us</Link>
          <Link to="mailto:medlantic@gmail.com">medlantic@gmail.com</Link>
        </div>
        <div>
          <p className="footer-label">Get in touch</p>
          <p>{brand.address}</p>
          <a href="/contact">Use the enquiry form</a>
          <a href="tel:+2348173160320">+234 817 316 0320</a>
        </div>
        <div>
          <p className="footer-label">Let’s make it happen</p>
          <p>
            Tell us what you’re printing and we’ll help you find the right
            solution.
          </p>
          <Link className="red-button" to="/contact">
            Start a project <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Medlantic Communications Ltd. All rights
          reserved.
        </span>
        <span>Print · Design · Brand Experiences</span>
        <span className="socials">
          <a href="#" aria-label="Instagram">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="#" aria-label="Facebook">
           <i class="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="LinkedIn">
            <i class="fa-brands fa-linkedin-in"></i>
          </a>
        </span>
      </div>
    </footer>
  );
}
function ServiceCard({ item, index }) {
  return (
    <Reveal delay={index * 0.05}>
      <Link to="/contact" className="service-card">
        <div className="service-image">
          <img src={item.image} alt={item.name} />
          <span>0{index + 1}</span>
          <i>
            <ArrowUpRight />
          </i>
        </div>
        <div className="service-info">
          <small>{item.type}</small>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
      </Link>
    </Reveal>
  );
}
function Home() {
  const featured = services.slice(0, 4);
  return (
    <main>
      <section className="hero print-hero">
        <div className="hero-grain" />
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">
              <span /> MEDLANTIC COMMUNICATIONS LTD
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1>
              Think Printing 
              <br />
              <em>Think Medlantic</em>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="hero-text">
              From the first sketch to the final print, we help brands
              communicate clearly, confidently and creatively.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="hero-cta">
              <Link className="red-button" to="/services">
                Explore our services <ArrowDownRight size={17} />
              </Link>
              <Link className="text-link light-link" to="/projects">
                See our work <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
        <motion.div
          className="hero-art"
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="hero-image print-hero-image" />
          <div className="hero-ring" />
          <div className="hero-caption">
            <span>01</span>
            <p>
              Print that works
              <br />
              <b>For brands with purpose</b>
            </p>
          </div>
        </motion.div>
        <div className="hero-side">
          <span>SCROLL TO DISCOVER</span>
          <ArrowDownRight size={17} />
        </div>
      </section>
      <section className="statement section-pad">
        <div className="statement-label">The Medlantic approach</div>
        <div className="statement-copy">
          <p>
            Good printing does more than carry a message. It makes your{" "}
            <b>brand remembered.</b>
          </p>
          <Link className="round-arrow" to="/about">
            <ArrowDownRight />
          </Link>
        </div>
      </section>
      <section className="featured section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> What we do
            </p>
            <h2>
              Print solutions
              <br />
              <em>with purpose.</em>
            </h2>
          </div>
          <Link className="text-link" to="/services">
            All services <ArrowRight size={16} />
          </Link>
          
        </div>
        <div className="product-grid home-grid">
          {featured.map((s, i) => (
            <ServiceCard key={s.id} item={s} index={i} />
          ))}
        </div>
      </section>
      <section className="split-story">
        <div className="split-image story-image">
          <img
            src="https://res.cloudinary.com/dzzl28aef/image/upload/v1797095180/Orange_County_Printing_v1wlyz.jpg"
            alt="Creative design and print production"
          />
        </div>
        <div className="split-copy dark-panel">
          <p className="eyebrow">
            <span /> Who we are
          </p>
          <h2>
            Creative thinking.
            <br />
            <em>Careful execution.</em>
          </h2>
          <p>{brand.story}</p>
          <Link className="red-button" to="/about">
            Discover Medlantic <ArrowRight size={16} />
          </Link>
          <div className="micro-stats">
            <span>
              <b>01</b> Quality-led production
            </span>
            <span>
              <b>02</b> Creative problem solving
            </span>
            <span>
              <b>03</b> Reliable delivery
            </span>
          </div>
        </div>
      </section>
      <section className="collections-band section-pad">
        <div className="band-head">
          <p className="eyebrow">
            <span /> Built around your needs
          </p>
          <h2>
            From concept to
            <br />
            <em>finished product.</em>
          </h2>
        </div>
        <div className="category-cards">
          {services.slice(0, 3).map((s, i) => (
            <Link className="category-card" key={s.id} to="/services">
              <img src={s.image} alt={s.name} />
              <div className="category-overlay" />
              <div className="category-copy">
                <span>0{i + 1} / SERVICE</span>
                <h3>
                  {s.name}
                  <ArrowUpRight size={20} />
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="craft-section">
        <div className="craft-inner">
          <p className="eyebrow">
            <span /> Our commitment
          </p>
          <h2>
            Details make
            <br />
            <em>the difference.</em>
          </h2>
          <p>
            We pay attention to the choices that shape the final result:
            materials, colour, finishing, consistency and presentation. Your
            work deserves to look its best in every format.
          </p>
          <div className="craft-points">
            <span>Print quality</span>
            <span>Creative design</span>
            <span>Reliable service</span>
          </div>
          <Link className="text-link light-link" to="/contact">
            Let’s discuss your project <ArrowRight size={16} />
          </Link>
        </div>
        <div className="print-visual">
          <div className="paper-stack">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="print-stamp">
            PRINT
            <br />
            <b>MATTERS.</b>
          </div>
        </div>
      </section>
      <section className="journal-preview section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> Selected projects
            </p>
            <h2>
              Work that speaks
              <br />
              <em>for itself.</em>
            </h2>
          </div>
          <Link className="text-link" to="/projects">
            View our work <ArrowRight size={16} />
          </Link>
        </div>
        <div className="journal-grid">
          {initialProjects.slice(0, 3).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07}>
              <Link className="journal-card" to="/projects">
                <div className="journal-img">
                  <img src={p.image} alt={p.name} />
                  <span>{p.category}</span>
                </div>
                <div className="journal-meta">
                  <span>MEDLANTIC PROJECTS</span>
                  <ArrowUpRight size={16} />
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="consultation">
        <div className="consultation-inner">
          <p className="eyebrow">
            <span style={{ color: "white" }} /> Have a project in mind?
          </p>
          <h2>
            Let’s make
            <br />
            <em>it happen.</em>
          </h2>
          <p>
            Share your brief with us. We’ll help you choose the right format,
            finish and production approach.
          </p>
          <Link className="red-button" to="/contact">
            Request a quote <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
function PageIntro({ eyebrow, title, em, copy }) {
  return (
    <section className="catalog-intro section-pad">
      <div>
        <p className="eyebrow">
          <span /> {eyebrow}
        </p>
        <h1>
          {title}
          <br />
          <em>{em}</em>
        </h1>
      </div>
      <p>{copy}</p>
    </section>
  );
}
function Services() {
  return (
    <main className="catalog-page">
      <PageIntro
        eyebrow="What we do"
        title="Services built"
        em="around you."
        copy="Whether you need a single print run or a complete brand experience, our services are designed to help your message reach people with clarity and impact."
      />
      <section className="section-pad">
        <div className="product-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.id} item={s} index={i} />
          ))}
        </div>
      </section>
    </main>
  );
}
function Projects() {
  const [items, setItems] = useState(
    () =>
      JSON.parse(localStorage.getItem("medlantic_projects") || "null") ||
      initialProjects,
  );
  const [q, setQ] = useState("");
  const filtered = items.filter((p) =>
    (p.name + " " + p.category).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <main className="catalog-page">
      <PageIntro
        eyebrow="Selected work"
        title="Made to"
        em="be noticed."
        copy="A selection of print, design and branding projects. Explore the range of ways we help ideas become tangible brand experiences."
      />
      <section className="section-pad">
        <div className="project-toolbar">
          <label>
            <Search size={17} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search projects"
            />
          </label>
          <span>{filtered.length} projects</span>
        </div>
        <div className="product-grid">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.04}>
              <article className="project-card">
                <div className="product-image">
                  <img src={p.image} alt={p.name} />
                  <span className="product-number">{p.category}</span>
                </div>
                <div className="product-info">
                  <div>
                    <p>MEDLANTIC / SELECTED WORK</p>
                    <h3>{p.name}</h3>
                  </div>
                  <ArrowUpRight size={18} />
                </div>
                <p className="project-description">{p.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
function About() {
  return (
    <main className="about-page">
      <PageIntro
        eyebrow="About Medlantic"
        title="Communication"
        em="that connects."
        copy={brand.story}
      />
      <section className="split-story">
        <div className="split-image">
          <img
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85"
            alt="Creative planning and print"
          />
        </div>
        <div className="dark-panel">
          <p className="eyebrow">
            <span /> Our philosophy
          </p>
          <h2>
            Make every
            <br />
            <em>detail count.</em>
          </h2>
          <p>{brand.philosophy}</p>
          <div className="micro-stats">
            <span>
              <b>01</b> Listen to the brief
            </span>
            <span>
              <b>02</b> Create with intent
            </span>
            <span>
              <b>03</b> Produce with care
            </span>
          </div>
        </div>
      </section>
      <section className="section-pad values-grid">
        <div>
          <p className="eyebrow">
            <span /> Why Medlantic
          </p>
          <h2>
            Built on the
            <br />
            <em>right things.</em>
          </h2>
        </div>
        <div className="value-list">
          <article>
            <b>01</b>
            <h3>Quality first</h3>
            <p>
              We care about the finish, the consistency and the impression your
              print leaves behind.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Creative partnership</h3>
            <p>
              We work with you to translate an idea or brief into a practical,
              compelling result.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Dependable service</h3>
            <p>
              Clear communication and thoughtful execution at every stage of the
              job.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}



function Contact() {
  const [state, handleSubmit] = useForm('xwlbrrjn');
  const customerName = document.getElementById('name')?.value;
  if (state.succeeded) {
    return (
      <main className="contact-page section-pad">
        <div className="form-success">
          <div>
            <Link className="med-logo" to="/">
      <img
        src="https://res.cloudinary.com/dzzl28aef/image/upload/v1796997159/MEDLANTIC_svfkjq.png"
        alt="Medlantic Communications Ltd"
      />
    </Link>
          </div>
          <h2>Thank you!</h2>

          <h3>{customerName}</h3>
          <p>
            Your enquiry has been sent successfully.
            We will contact you shortly.
          </p>
           <a
                className="dark-button whatsApp"
                href="https://wa.me/2348173160320"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
        </div>
      </main>
    );
  }

  return (
    <main className="contact-page section-pad">
      <div className="contact-grid">
        <div>
          <p className="eyebrow">
            <span /> Start a conversation
          </p>

          <h1>
            Let’s talk
            <br />
            <em>print.</em>
          </h1>

          <p className="contact-intro">
            Tell us what you have in mind. Share the quantity, size, material,
            finishing and timeline if you know them. We’ll help you take it from
            there.
          </p>

          <div className="contact-details">
            <a href="/contact">
              <span>Email</span>
              Contact form
            </a>

            <div>
              <span>Location</span>
              {brand.address}
            </div>

            <div>
              <span>Services</span>
              Printing · Design · Branding
            </div>

            <div>
              <a
                className="dark-button whatsApp"
                href="https://wa.me/2348173160320"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit} id="contact-form"
        >
          <p className="eyebrow">
            <span /> Project enquiry
          </p>

          <label>
            Your name
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              id="name"
            />
          </label>

          <label>
            WhatsApp number
            <input
              type="tel"
              name="tel"
              required
              placeholder="WhatsApp number"
            />
          </label>

          <ValidationError
            prefix="WhatsApp number"
            field="tel"
            errors={state.errors}
          />

          <label>
            Email address
            <input
              type="email"
              name="email"
              required
              placeholder="you@company.com"
            />
          </label>

          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
          />

          <label>
            What do you need?
            <select name="service" required defaultValue="">
              <option value="" disabled>
                Choose a service
              </option>

              {services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Project details
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Tell us about your project, quantity and timeline..."
            />
          </label>

          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
          />

          <button
            className="dark-button"
            type="submit"
            disabled={state.submitting}
          >
            {state.submitting ? 'Sending...' : 'Send enquiry'}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </main>
  );
}



function Admin() {
  const [logged, setLogged] = useState(false);
  const [tab, setTab] = useState("projects");
  const [items, setItems] = useState(
    () =>
      JSON.parse(localStorage.getItem("medlantic_projects") || "null") ||
      initialProjects,
  );
  const [form, setForm] = useState({
    name: "",
    category: "Corporate Printing",
    description: "",
    image: "",
  });
  const [notice, setNotice] = useState("");
  const [edit, setEdit] = useState(null);
  const [posts, setPosts] = useState(() =>
    JSON.parse(localStorage.getItem("medlantic_posts") || "[]"),
  );
  const [post, setPost] = useState({ title: "", body: "", image: "" });
  function saveProject(e) {
    e.preventDefault();
    const next = edit
      ? items.map((x) => (x.id === edit ? { ...form, id: edit } : x))
      : [{ ...form, id: Date.now() }, ...items];
    setItems(next);
    localStorage.setItem("medlantic_projects", JSON.stringify(next));
    setForm({
      name: "",
      category: "Corporate Printing",
      description: "",
      image: "",
    });
    setEdit(null);
    setNotice("Project saved successfully.");
  }
  function deleteProject(id) {
    const next = items.filter((x) => x.id !== id);
    setItems(next);
    localStorage.setItem("medlantic_projects", JSON.stringify(next));
    setNotice("Project removed.");
  }
  if (!logged)
    return (
      <main className="admin-login">
        <div className="admin-card">
          <Logo />
          <p className="eyebrow">
            <span /> Secure workspace
          </p>
          <h1>
            Admin <em>access.</em>
          </h1>
          <p>
            Sign in to manage Medlantic projects and updates. Demo access:
            admin@medlantic.com / Medlantic2026
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              if (
                d.get("email") === "admin@medlantic.com" &&
                d.get("password") === "Medlantic2026"
              )
                setLogged(true);
              else setNotice("Email or password is incorrect.");
            }}
          >
            <label>
              Email
              <input name="email" type="email" required />
            </label>
            <label>
              Password
              <input name="password" type="password" required />
            </label>
            <button className="dark-button">
              Sign in <ArrowRight size={16} />
            </button>
          </form>
          {notice && <div className="admin-notice">{notice}</div>}
          <small>
            This is a front-end demo login. Add server-side authentication
            before publishing.
          </small>
        </div>
      </main>
    );
  return (
    <main className="admin-page section-pad">
      <div className="admin-header">
        <div>
          <p className="eyebrow">
            <span /> Medlantic workspace
          </p>
          <h1>
            Manage <em>content.</em>
          </h1>
        </div>
        <button className="ghost-button" onClick={() => setLogged(false)}>
          Sign out
        </button>
      </div>
      <div className="admin-tabs">
        <button
          className={tab === "projects" ? "active" : ""}
          onClick={() => setTab("projects")}
        >
          Projects <span>{items.length}</span>
        </button>
        <button
          className={tab === "posts" ? "active" : ""}
          onClick={() => setTab("posts")}
        >
          Updates <span>{posts.length}</span>
        </button>
      </div>
      {notice && (
        <div className="success-banner">
          <Check size={16} />
          {notice}
        </div>
      )}
      {tab === "projects" ? (
        <div className="admin-layout">
          <form className="admin-form" onSubmit={saveProject}>
            <h2>{edit ? "Edit project" : "Add a project"}</h2>
            <label>
              Project name
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              Category
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </label>
            <label>
              Image URL
              <input
                required
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="https://..."
              />
            </label>
            <label>
              Description
              <textarea
                required
                rows="4"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </label>
            <button className="dark-button">
              {edit ? "Update project" : "Publish project"}{" "}
              <ArrowRight size={16} />
            </button>
            {edit && (
              <button
                type="button"
                className="ghost-button"
                onClick={() => {
                  setEdit(null);
                  setForm({
                    name: "",
                    category: "Corporate Printing",
                    description: "",
                    image: "",
                  });
                }}
              >
                Cancel edit
              </button>
            )}
          </form>
          <div className="admin-list">
            <div className="admin-list-head">
              <h2>Published projects</h2>
              <span>{items.length} projects</span>
            </div>
            {items.map((p) => (
              <div className="admin-item" key={p.id}>
                <img src={p.image} alt="" />
                <div>
                  <b>{p.name}</b>
                  <small>{p.category}</small>
                </div>
                <div className="admin-item-actions">
                  <button
                    onClick={() => {
                      setEdit(p.id);
                      setForm(p);
                    }}
                  >
                    Edit
                  </button>
                  <button onClick={() => deleteProject(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="admin-layout">
          <form
            className="admin-form"
            onSubmit={(e) => {
              e.preventDefault();
              const next = [{ ...post, id: Date.now() }, ...posts];
              setPosts(next);
              localStorage.setItem("medlantic_posts", JSON.stringify(next));
              setPost({ title: "", body: "", image: "" });
              setNotice("Update published.");
            }}
          >
            <h2>Publish an update</h2>
            <label>
              Title
              <input
                required
                value={post.title}
                onChange={(e) => setPost({ ...post, title: e.target.value })}
              />
            </label>
            <label>
              Image URL
              <input
                value={post.image}
                onChange={(e) => setPost({ ...post, image: e.target.value })}
              />
            </label>
            <label>
              Update
              <textarea
                rows="5"
                required
                value={post.body}
                onChange={(e) => setPost({ ...post, body: e.target.value })}
              />
            </label>
            <button className="dark-button">
              Publish update <ArrowRight size={16} />
            </button>
          </form>
          <div className="admin-list">
            <div className="admin-list-head">
              <h2>Published updates</h2>
              <span>{posts.length} updates</span>
            </div>
            {posts.map((p) => (
              <div className="admin-item" key={p.id}>
                <div>
                  <b>{p.title}</b>
                  <small>{p.body}</small>
                </div>
                <div className="admin-item-actions">
                  <button
                    onClick={() => {
                      const next = posts.filter((x) => x.id !== p.id);
                      setPosts(next);
                      localStorage.setItem(
                        "medlantic_posts",
                        JSON.stringify(next),
                      );
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">
        <span /> MEDLANTIC
      </p>
      <h1>
        Page not
        <br />
        <em>found.</em>
      </h1>
      <Link className="dark-button" to="/">
        Return home <ArrowRight size={16} />
      </Link>
    </main>
  );
}

function WhatsAppButton() {
  const phoneNumber = "+234 817 316 0320".replace(/\D/g, "");
  
  const message = "Hello MEDLANTIC Communications, I would like to make an enquiry.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappURL}
      className="whatsapp-toast"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MEDLANTIC on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <i class="fa-brands fa-whatsapp"></i>
    </a>
  );
}



export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/ceo" element={<CeoPage />} />
        <Route path="/team" element={<PeoplePage />} />
      </Routes>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
