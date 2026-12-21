
import React from "react";
import { CircleUserRound } from "lucide-react";

export default function CeoPage() {
  return (
    <main className="people-page">
      <section className="catalog-intro section-pad">
        <div>
          <p className="eyebrow"><span /> Leadership</p>
          <h1>
            A vision for
            <br />
            <em>better impressions.</em>
          </h1>
        </div>
        <p>
          Meet the leadership behind MEDLANTIC Communications Ltd.
          Discover the vision and values driving our commitment to
          quality printing, thoughtful design and excellent service.
        </p>
      </section>

      <section className="leader-feature section-pad">
        <div className="leader-photo">
          <div className="profile-placeholder">
            <CircleUserRound size={76} />
            <span>CEO PORTRAIT</span>
          </div>
        </div>

        <div className="leader-copy">
          <p className="eyebrow"><span /> Chief Executive Officer</p>
          <h2>
            Leadership
            <br />
            <em>with purpose.</em>
          </h2>

          <p>
            At MEDLANTIC, our ambition is to help people and
            organisations communicate with confidence through
            thoughtful design and quality print production.
          </p>

          <p className="profile-note">
            Add the CEO's approved name and professional biography here.
          </p>

          <div className="leader-signoff">
            MEDLANTIC COMMUNICATIONS LTD
          </div>
        </div>
      </section>

      <section className="leader-message section-pad">
        <p className="eyebrow">
          <span /> A message from leadership
        </p>

        <h2>
          “Every detail is an opportunity to make a lasting impression.”
        </h2>

        <p className="profile-note">
          Replace this introductory statement with the CEO's approved message.
        </p>
      </section>
    </main>
  );
}
