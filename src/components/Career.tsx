import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python Developer Intern</h4>
                <h5>Apeejay School, Saket • Delhi</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Jun 2024 – Nov 2024. Designed and developed interactive Python
              learning tools using OOP, Flask/Django, NumPy, Pandas, and SQL,
              collaborating on code reviews, debugging, and classroom
              optimization.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Management Lead</h4>
                <h5>
                  Institution Innovation Council (IIC), MoE &amp; AICTE • Delhi
                </h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Oct 2025 – Present. Coordinated innovation and entrepreneurship
              events, conducted emerging-tech research, and facilitated
              workshops. Also cleared the SIH 2025 Internal Round &amp; began
              BCA at GGSIPU (9.05 CGPA).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cyber Security &amp; AI Intern</h4>
                <h5>TSN Security • Delhi</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Jul 2026. Investigated real-time security alerts with Burp Suite,
              Splunk, Kali Linux, Nmap, Wireshark, and SQLMap; applied OWASP Top
              10 testing and solved TryHackMe &amp; PortSwigger CTF labs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Executive</h4>
                <h5>Google Developers Group (GDG) On Campus • Delhi</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Oct 2026 – Present. Built the GDG on Campus website (Angular,
              FastAPI, Firebase), co-organised a hackathon with GDG India, and
              hosted Google speaker workshops &amp; Cloud Arcade sessions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
