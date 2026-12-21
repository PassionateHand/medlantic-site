
import React from "react";
import { CircleUserRound } from "lucide-react";
import { Link } from "react-router-dom";

const staff = [
  {
    name: "Staff Name",
    role: "Creative & Design",
    bio: "Add staff biography here.",
    image: ""
  },
  {
    name: "Staff Name",
    role: "Print Production",
    bio: "Add staff biography here.",
    image: ""
  },
  {
    name: "Staff Name",
    role: "Client Service",
    bio: "Add staff biography here.",
    image: ""
  },
  {
    name: "Staff Name",
    role: "Finishing & Quality",
    bio: "Add staff biography here.",
    image: ""
  }
];

const testimonials = [
  {
    name: "Customer Name",
    company: "Company Name",
    message: "Insert an approved customer testimonial here."
  },
  {
    name: "Customer Name",
    company: "Company Name",
    message: "Insert an approved customer testimonial here."
  },
  {
    name: "Customer Name",
    company: "Company Name",
    message: "Insert an approved customer testimonial here."
  }
];

export default function PeoplePage() {
  return (
    <main className="people-page">

      {/* STAFF DIRECTORY */}
      <section className="catalog-intro section-pad">
        <div>
          <p className="eyebrow"><span /> Our People</p>
          <h1>
            Meet the
            <br />
            <em>MEDLANTIC team.</em>
          </h1>
        </div>

        <p>
          Meet the people behind our creativity, production,
          customer service and commitment to quality.
        </p>
      </section>

      <section className="section-pad team-section">
        <div className="team-intro">
          <p className="eyebrow"><span /> Our People</p>
          <h2>
            Good work is
            <br />
            <em>a team effort.</em>
          </h2>
          <p>
            From the first conversation to the final quality check,
            every contribution matters.
          </p>
        </div>

        <div className="team-grid">
          {staff.map((person, index) => (
            <article className="team-card" key={index}>
              <div className="team-photo">
                {person.image ? (
                  <img src={person.image} alt={person.name} />
                ) : (
                  <>
                    <CircleUserRound size={54} />
                    <span>STAFF PHOTO</span>
                  </>
                )}
              </div>

              <div className="team-meta">
                <small>TEAM MEMBER 0{index + 1}</small>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <span className="profile-note">{person.bio}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="section-pad testimonials-section">
        <div className="testimonial-heading">
          <p className="eyebrow"><span /> Client Feedback</p>
          <h2>
            Words that
            <br />
            <em>matter.</em>
          </h2>
          <p>
            We value every client relationship. Here are some
            experiences shared by our customers.
          </p>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={index}>
              <div className="quote-mark">“</div>

              <p>{item.message}</p>

              <div className="testimonial-author">
                <h3>{item.name}</h3>
                <span>{item.company}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="consultation">
        <div className="consultation-inner">
          <p className="eyebrow"><span /> Work with us</p>
          <h2>
            Let's make
            <br />
            <em>it happen.</em>
          </h2>
          <p>
            Have a printing or branding project? We'd love to hear from you.
          </p>
          <Link className="red-button" to="/contact">
            Start a project
          </Link>
        </div>
      </section>

    </main>
  );
}
