import React, { useEffect, useState } from 'react';
import './App.css';
import SiteNavbar from './components/SiteNavbar';

function JobOpenings() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="job-openings-page classy-about-bg">
      <SiteNavbar />

      <main className="job-openings-main">
        <section className="job-openings-hero">
          <p className="job-openings-kicker">Careers at Lamm &amp; Company</p>
          <h1>Explore Open Positions</h1>
          <p>Join a team committed to professional excellence, personal growth, and helping clients succeed.</p>
        </section>

        <section className="job-openings-list" aria-label="Current job openings">
          <article className="job-opening-card">
            <header className="job-opening-header">
              <div>
                <p className="job-opening-label">Open Position</p>
                <h2>Seasonal Administrative Associate</h2>
              </div>
              <p className="job-opening-date"><strong>Date posted:</strong> December 28, 2026</p>
            </header>

            <p className="job-opening-summary">
              <strong>January through April 15, with consideration for full-time employment.</strong>
            </p>

            <h3>Join Our Team!</h3>
            <p>
              We’re a friendly, medium-sized CPA firm dedicated to serving Idaho — and we’re looking
              for a rockstar Tax Season Administrative Associate to help keep our office running smoothly!
            </p>
            <p>
              If you're someone who loves keeping things organized, enjoys chatting with clients, and
              knows your way around Microsoft Office like a pro, we’d love to meet you! We’re looking
              for someone who’s not just capable, but excited to jump in and support our team with
              top-notch administrative skills.
            </p>

            <h3>Here’s what you can expect:</h3>
            <ul>
              <li>A laid-back, supportive work environment</li>
              <li>Competitive pay based on your experience</li>
              <li>A seasonal part or full-time role, with the possibility of becoming regular full-time</li>
            </ul>
            <p>
              So, if you’re ready to bring your energy, skills, and positive vibes to a team that values
              what you do — apply today!
            </p>

            <h3>Job Type</h3>
            <p>
              Seasonal Full-time or Part-Time (flexible hours), with consideration for Regular Full-Time
              (Monday through Friday)
            </p>

            <h3>Experience</h3>
            <ul>
              <li>Client relationship management: 1 year (Preferred)</li>
              <li>Excellent verbal and written communication and interpersonal skills</li>
              <li>Ability to manage multiple projects and meet deadlines</li>
              <li>Ability to work well in a team environment</li>
            </ul>

            <h3>Education</h3>
            <p>High School Graduate</p>

            <h3>Locations</h3>
            <p>McCall, Fruitland, Emmett, Weiser, Kuna, and Boise</p>

            <h3>Responsibilities</h3>
            <ul>
              <li>Answers phone calls, schedules meetings, and supports visitors.</li>
              <li>Carries out administrative duties such as filing, typing, copying, binding, and scanning.</li>
              <li>Exhibits polite and professional communication via phone, e-mail, and mail.</li>
              <li>Supports the team by performing tasks related to organization and effective communication.</li>
              <li>Provides information by answering questions and requests.</li>
              <li>Contributes to team effort by accomplishing related results as needed.</li>
            </ul>

            <p className="job-opening-contact">
              For additional information or to apply, email{' '}
              <a href="mailto:info@lammcocpa.com">info@lammcocpa.com</a>
            </p>

            <a
              href="mailto:lcolligan@lammcocpa.com?subject=Application%20-%20Seasonal%20Administrative%20Associate&body=Hello%20Lamm%20%26%20Company%2C%0D%0A%0D%0AI%20am%20interested%20in%20the%20Seasonal%20Administrative%20Associate%20position%20posted%20on%20December%2028%2C%202026.%20I%20have%20attached%20my%20resume%20for%20your%20review.%0D%0A%0D%0AThank%20you%2C%0D%0A"
              className="job-apply-button"
            >
              Apply Now
            </a>
          </article>
        </section>
      </main>

      <footer className="footer">
        &copy; {new Date().getFullYear()} Lamm &amp; Company. All rights reserved.{' '}
        <a href="https://www.facebook.com/lammcocpa/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook" title="Facebook">
          <span className="social-icon social-icon-fb" aria-hidden="true">f</span>
        </a>{' '}
        <a href="https://www.linkedin.com/company/lamm-&-company-cpa/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn" title="LinkedIn">
          <span className="social-icon social-icon-in" aria-hidden="true">in</span>
        </a>
      </footer>

      {showScroll && (
        <button className="scroll-to-top" onClick={scrollToTop} aria-label="Scroll to top">
          <span className="scroll-arrow">&#8593;</span>
        </button>
      )}
    </div>
  );
}

export default JobOpenings;
