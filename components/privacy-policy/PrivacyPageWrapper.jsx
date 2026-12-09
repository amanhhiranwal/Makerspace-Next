export default function PrivacyPageWrapper() {
  return (
    <div className="privacy-page-wrapper container">
      {/* Top Hero Section */}
      <header className="privacy-hero">
        <span className="legal-badge">LEGAL</span>
        <h1>Privacy Policy</h1>
        <p className="privacy-intro-text">
          This Privacy Policy explains how Makerspace Masters ("we", "us", or "our") collects, uses, stores,
          and protects the personal information you provide when you visit makerspacemasters.com or submit an
          enquiry through our website. By using our website, you agree to the practices described in this
          policy.
        </p>
        <p className="privacy-intro-text">
          This Privacy Policy is designed to address the privacy requirements applicable to Makerspace
          Masters' operations and users in India, the United States of America, and the United Arab Emirates,
          as applicable to the relevant entity, activity, and jurisdiction.
        </p>
        <div className="privacy-meta-dates">
          <div>
            <strong>Effective Date:</strong> 10 September 2026
          </div>
          <div>
            <strong>Last Updated:</strong> 10 September 2026
          </div>
        </div>
      </header>
      {/* Main Content & Sticky TOC Layout */}
      <div className="row privacy-grid">
        {/* Left Column: Sticky Table of Contents */}
        <aside className="col-lg-3">
          <nav className="privacy-sidebar-nav" aria-label="Privacy Policy Table of Contents">
            <span className="contents-badge">CONTENTS</span>
            <ul className="toc-link-list" id="privacyToc">
              <li className="toc-item">
                <a className="toc-link active" href="#section-01">
                  <span className="toc-num">01</span>
                  <span className="toc-text">Who We Are</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-02">
                  <span className="toc-num">02</span>
                  <span className="toc-text">What Information We Collect</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-03">
                  <span className="toc-num">03</span>
                  <span className="toc-text">How We Use Your Information</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-04">
                  <span className="toc-num">04</span>
                  <span className="toc-text">Cookies and Tracking Technologies</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-05">
                  <span className="toc-num">05</span>
                  <span className="toc-text">Data Storage and Security</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-06">
                  <span className="toc-num">06</span>
                  <span className="toc-text">Data Sharing</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-07">
                  <span className="toc-num">07</span>
                  <span className="toc-text">Your Rights</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-08">
                  <span className="toc-num">08</span>
                  <span className="toc-text">Children's Privacy</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-09">
                  <span className="toc-num">09</span>
                  <span className="toc-text">Third-Party Links</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-10">
                  <span className="toc-num">10</span>
                  <span className="toc-text">International Data Transfers</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-11">
                  <span className="toc-num">11</span>
                  <span className="toc-text">Changes to This Policy</span>
                </a>
              </li>
              <li className="toc-item">
                <a className="toc-link" href="#section-12">
                  <span className="toc-num">12</span>
                  <span className="toc-text">Contact Us</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>
        {/* Right Column: Sections inside Clean White Card */}
        <div className="col-lg-9">
          <div className="privacy-content-card">
            {/* Section 01 */}
            <section id="section-01" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">01</span>
                <h2 className="policy-section-title">Who We Are</h2>
              </div>
              <p className="policy-p">
                Makerspace Masters designs, delivers, and manages premium innovation labs and hands-on
                learning spaces for schools, colleges, and educational institutions across India and globally.
              </p>
              <p className="policy-p">
                Our registered contact is:
                <br /> <strong>Website:</strong>{" "}
                <a
                  className="policy-link"
                  href="https://makerspacemasters.com/"
                  target="_blank"
                  rel="noopener"
                >
                  https://makerspacemasters.com
                </a>
                <br /> <strong>Email:</strong>{" "}
                <a className="policy-link" href="mailto:hello@makerspacemasters.com">
                  hello@makerspacemasters.com
                </a>
                <br /> <strong>Phone:</strong>{" "}
                <a className="policy-link" href="tel:18005477600">
                  1800-547-7600
                </a>{" "}
                (Toll-Free)
              </p>
              <div className="policy-card">
                <h5>Our Offices</h5>
                <p className="policy-p mb-2">
                  <strong>Makerspace Masters India Pvt Ltd</strong>
                  <br /> B89, Sector 65, Noida, Uttar Pradesh 201301 - INDIA
                </p>
                <p className="policy-p mb-2">
                  <strong>Makerspace Masters LLC</strong>
                  <br /> 30 N Gould St Ste R, Sheridan, WY 82801 - USA
                </p>
                <p className="policy-p mb-0">
                  <strong>Makerspace Masters Innovations</strong>
                  <br /> Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates
                </p>
              </div>
            </section>
            {/* Section 02 */}
            <section id="section-02" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">02</span>
                <h2 className="policy-section-title">What Information We Collect</h2>
              </div>
              <p className="policy-p">
                We collect data in two ways: information collected automatically when you browse, and
                temporary session data.
              </p>
              {/* 2a */}
              <h3 className="policy-subheading">2a. Information Collected Automatically</h3>
              <p className="policy-p">
                When you visit our website, our analytics tools (loaded via Google Tag Manager) automatically
                collect certain technical and behavioural data. This data does not identify you personally:
              </p>
              <div className="policy-table-responsive">
                <table className="policy-table">
                  <thead>
                    <tr>
                      <th>Data Type</th>
                      <th>Examples</th>
                      <th>Collected By</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>IP address</td>
                      <td>203.x.x.x (anonymised by Google)</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>{"Browser & device type"}</td>
                      <td>Chrome 126, Windows 11, iPhone 15</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>Operating system</td>
                      <td>macOS, Android 14</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>Pages visited</td>
                      <td>/, /makerspace-masters, /contact</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>Referral source</td>
                      <td>Google Search, direct, LinkedIn</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>Time spent on pages</td>
                      <td>Duration per page, bounce rate</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>{"Screen resolution & language"}</td>
                      <td>1920×1080, en-IN</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>Approximate geographic location</td>
                      <td>Country, state, city (derived from IP)</td>
                      <td>Google Analytics</td>
                    </tr>
                    <tr>
                      <td>Session identifiers</td>
                      <td>Anonymous cookie IDs (e.g., _ga, _gid)</td>
                      <td>Google Analytics</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="policy-p">
                Google's own privacy policy governs how they handle this data:{" "}
                <a
                  className="policy-link"
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener"
                >
                  policies.google.com/privacy
                </a>
                .
              </p>
              <h4 className="policy-subheading">Cookies Set Automatically</h4>
              <div className="policy-table-responsive">
                <table className="policy-table">
                  <thead>
                    <tr>
                      <th>Cookie Name</th>
                      <th>Type</th>
                      <th>Duration</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>_ga</code>
                      </td>
                      <td>Analytics</td>
                      <td>2 years</td>
                      <td>Distinguishes unique users</td>
                    </tr>
                    <tr>
                      <td>
                        <code>_gid</code>
                      </td>
                      <td>Analytics</td>
                      <td>24 hours</td>
                      <td>Distinguishes users within a session</td>
                    </tr>
                    <tr>
                      <td>
                        <code>ga*</code>
                      </td>
                      <td>Analytics</td>
                      <td>2 years</td>
                      <td>Stores session state for GA4</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="policy-p">
                You can opt out of Google Analytics at any time using the Google Analytics Opt-Out Browser
                Add-On, or by disabling cookies in your browser settings.
              </p>
              {/* 2b */}
              <h3 className="policy-subheading mt-4">2b. Session Data</h3>
              <p className="policy-p">
                When you submit an enquiry, our server temporarily stores a session flag (
                <code>contactSubmitted</code>) in your browser session to confirm the submission was
                successful and display the thank-you page.
              </p>
              <p className="policy-p mb-2">This flag:</p>
              <ul className="policy-list">
                <li>Contains no personal data — it is a simple true/false marker.</li>
                <li>Expires automatically when you close your browser or the session ends.</li>
                <li>Is never written to our database or sent externally.</li>
              </ul>
            </section>
            {/* Section 03 */}
            <section id="section-03" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">03</span>
                <h2 className="policy-section-title">How We Use Your Information</h2>
              </div>
              <p className="policy-p mb-2">We use the information you provide solely to:</p>
              <ul className="policy-list">
                <li>
                  <strong>Respond to your enquiry</strong> — our team will contact you to discuss your
                  requirements.
                </li>
                <li>
                  <strong>Match you with the right solution</strong> — your details help us recommend the most
                  suitable lab setup or programme.
                </li>
                <li>
                  <strong>Internal records and follow-up</strong> — to maintain a record of your enquiry and
                  track our response.
                </li>
              </ul>
              <p className="policy-p">
                We do not use your personal information for unsolicited marketing, and we do not sell, rent,
                or trade your data to third parties.
              </p>
            </section>
            {/* Section 04 */}
            <section id="section-04" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">04</span>
                <h2 className="policy-section-title">Cookies and Tracking Technologies</h2>
              </div>
              <p className="policy-p mb-2">
                We use Google Tag Manager (GTM) on our website. GTM may load scripts such as Google Analytics
                that place cookies on your browser to:
              </p>
              <ul className="policy-list">
                <li>
                  Understand how visitors navigate our site (pages visited, time spent, referral source).
                </li>
                <li>Measure the effectiveness of our content.</li>
                <li>Improve website performance and user experience.</li>
              </ul>
              <h4 className="policy-subheading">What this means for you</h4>
              <ul className="policy-list">
                <li>Cookies placed via GTM are analytics cookies — they do not identify you personally.</li>
                <li>You can control or disable cookies through your browser settings at any time.</li>
                <li>
                  To opt out of Google Analytics tracking across sites, you can use the Google Analytics
                  Opt-Out Browser Add-On.
                </li>
              </ul>
              <p className="policy-p">
                We do not use advertising cookies, remarketing pixels, or any behavioural profiling tools
                beyond the above.
              </p>
            </section>
            {/* Section 05 */}
            <section id="section-05" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">05</span>
                <h2 className="policy-section-title">Data Storage and Security</h2>
              </div>
              <p className="policy-p">
                Enquiry data is stored in a secured database hosted on our server infrastructure.
              </p>
              <p className="policy-p">
                A copy of each enquiry is also sent via email to our internal team for follow-up purposes.
              </p>
              <p className="policy-p">
                We implement reasonable technical and organisational measures to protect your data from
                unauthorised access, disclosure, alteration, or destruction.
              </p>
              <p className="policy-p">
                We retain enquiry data for as long as necessary to service your request, and for a reasonable
                period thereafter for legitimate business record-keeping, after which it is securely deleted.
              </p>
            </section>
            {/* Section 06 */}
            <section id="section-06" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">06</span>
                <h2 className="policy-section-title">Data Sharing</h2>
              </div>
              <p className="policy-p mb-2">
                We do not sell or rent your personal data. We may share your data only in the following
                limited circumstances:
              </p>
              <ul className="policy-list">
                <li>
                  <strong>Internal Team Members:</strong> Staff who need it to respond to your enquiry.
                </li>
                <li>
                  <strong>Email Service Providers:</strong> Used solely to deliver our internal notification
                  emails (your data is not used by them for any other purpose).
                </li>
                <li>
                  <strong>Legal Obligation:</strong> If required by law, regulation, or a valid court order.
                </li>
              </ul>
            </section>
            {/* Section 07 */}
            <section id="section-07" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">07</span>
                <h2 className="policy-section-title">Your Rights</h2>
              </div>
              <h4 className="policy-subheading">India — Digital Personal Data Protection Act, 2023</h4>
              <p className="policy-p">
                Where the Digital Personal Data Protection Act, 2023 applies, you may have rights relating to
                your personal data, including the right to access, correct, and request deletion of personal
                data, withdraw consent, and raise a grievance. The Act and the Digital Personal Data
                Protection Rules, 2025 establish India's applicable framework for digital personal data
                protection. (
                <a
                  className="policy-link"
                  href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf?utm_source=chatgpt.com"
                  target="_blank"
                  rel="noopener"
                >
                  MeitY
                </a>
                )
              </p>
              <h4 className="policy-subheading">United States of America</h4>
              <p className="policy-p">
                For users and activities subject to applicable United States federal or state privacy
                requirements, Makerspace Masters will provide the rights and protections required by the
                applicable law.
              </p>
              <p className="policy-p">
                Makerspace Masters LLC is located in Sheridan, Wyoming. The United States does not have one
                single comprehensive federal consumer privacy law that applies uniformly to every business and
                every type of personal information. Applicable requirements therefore depend on the relevant
                federal or state law and the nature of the processing.
              </p>
              <p className="policy-p">
                Where applicable, federal requirements including the Children's Online Privacy Protection Act
                (COPPA) may apply to online services directed to children under 13 or where a service has
                actual knowledge that it is collecting personal information from a child under 13. (
                <a
                  className="policy-link"
                  href="https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions?utm_source=chatgpt.com"
                  target="_blank"
                  rel="noopener"
                >
                  Federal Trade Commission
                </a>
                )
              </p>
              <h4 className="policy-subheading">United Arab Emirates</h4>
              <p className="policy-p">
                For users and activities subject to UAE privacy requirements, Makerspace Masters Innovations
                will process personal data in accordance with applicable UAE data protection requirements,
                including Federal Decree-Law No. 45 of 2021 Regarding the Protection of Personal Data.
              </p>
              <p className="policy-p">
                The UAE Personal Data Protection Law establishes requirements concerning the processing,
                confidentiality, security, and protection of personal data and provides rights and protections
                for individuals. (
                <a
                  className="policy-link"
                  href="https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws.?utm_source=chatgpt.com"
                  target="_blank"
                  rel="noopener"
                >
                  u.ae
                </a>
                )
              </p>
              <div className="policy-card mt-3">
                <h5>Privacy Requests</h5>
                <p className="policy-p">
                  To exercise any applicable privacy rights, please contact us at:
                  <br />{" "}
                  <a className="policy-link" href="mailto:hello@makerspacemasters.com">
                    hello@makerspacemasters.com
                  </a>
                </p>
                <p className="policy-p mb-0">
                  Please use the subject line <strong>"Privacy Request"</strong>
                  .
                  <br /> We will respond within a reasonable time, generally within 15 business days, subject
                  to applicable law and the nature of the request.
                </p>
              </div>
            </section>
            {/* Section 08 */}
            <section id="section-08" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">08</span>
                <h2 className="policy-section-title">Children's Privacy</h2>
              </div>
              <p className="policy-p">
                Our website and services are directed at educational institutions and adults (principals,
                trustees, educators, and administrators).
              </p>
              <p className="policy-p">
                We do not knowingly collect personal data directly from individuals under the age of 18.
              </p>
              <p className="policy-p">
                Where applicable law establishes specific requirements for children's personal data, including
                requirements relating to parental consent or the protection of children's online information,
                we will comply with those requirements.
              </p>
              <p className="policy-p">
                For example, where COPPA applies in the United States, it provides specific protections for
                children under 13. (
                <a
                  className="policy-link"
                  href="https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions?utm_source=chatgpt.com"
                  target="_blank"
                  rel="noopener"
                >
                  Federal Trade Commission
                </a>
                )
              </p>
              <p className="policy-p">
                If you believe a child has submitted personal information to us, please contact us and we will
                promptly review the information and take appropriate action, including deletion where
                required.
              </p>
            </section>
            {/* Section 09 */}
            <section id="section-09" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">09</span>
                <h2 className="policy-section-title">Third-Party Links</h2>
              </div>
              <p className="policy-p">
                Our website may contain links to third-party websites (e.g., partner organisations, social
                media platforms).
              </p>
              <p className="policy-p">
                We are not responsible for the privacy practices of those sites and encourage you to review
                their policies separately.
              </p>
            </section>
            {/* Section 10 */}
            <section id="section-10" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">10</span>
                <h2 className="policy-section-title">International Data Transfers</h2>
              </div>
              <p className="policy-p">
                Because Makerspace Masters operates through entities and service arrangements that may involve
                India, the United States of America, and the United Arab Emirates, personal information may be
                processed or stored across these jurisdictions where necessary to provide our services and
                operate our website.
              </p>
              <p className="policy-p">
                Where personal data is transferred between jurisdictions, we will take reasonable steps to
                ensure that such transfers and processing are carried out in accordance with applicable data
                protection and privacy requirements.
              </p>
            </section>
            {/* Section 11 */}
            <section id="section-11" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">11</span>
                <h2 className="policy-section-title">Changes to This Policy</h2>
              </div>
              <p className="policy-p">We may update this Privacy Policy from time to time.</p>
              <p className="policy-p">
                When we do, we will revise the "Last Updated" date at the top of this page.
              </p>
              <p className="policy-p">
                Continued use of our website after any changes constitutes your acceptance of the updated
                policy.
              </p>
              <p className="policy-p">We recommend reviewing this page periodically.</p>
            </section>
            {/* Section 12 */}
            <section id="section-12" className="policy-section">
              <div className="policy-section-header">
                <span className="policy-section-num">12</span>
                <h2 className="policy-section-title">Contact Us</h2>
              </div>
              <p className="policy-p">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data
                practices, please reach out:
              </p>
              <div className="policy-card">
                <h5>Makerspace Masters</h5>
                <p className="policy-p mb-2">
                  📧{" "}
                  <a className="policy-link" href="mailto:hello@makerspacemasters.com">
                    hello@makerspacemasters.com
                  </a>
                </p>
                <p className="policy-p mb-2">
                  📞{" "}
                  <a className="policy-link" href="tel:18005477600">
                    1800-547-7600
                  </a>{" "}
                  (Toll-Free, India)
                </p>
                <p className="policy-p mb-3">
                  🌐{" "}
                  <a
                    className="policy-link"
                    href="https://makerspacemasters.com/"
                    target="_blank"
                    rel="noopener"
                  >
                    https://makerspacemasters.com
                  </a>
                </p>
                <h6 className="text-dark mt-3 mb-1 font-primary fw-semibold">India Office</h6>
                <p className="policy-p mb-2">
                  Makerspace Masters India Pvt Ltd
                  <br /> B89, Sector 65, Noida, Uttar Pradesh 201301 - INDIA
                </p>
                <h6 className="text-dark mt-3 mb-1 font-primary fw-semibold">USA Office</h6>
                <p className="policy-p mb-2">
                  Makerspace Masters LLC
                  <br /> 30 N Gould St Ste R, Sheridan, WY 82801 - USA
                </p>
                <h6 className="text-dark mt-3 mb-1 font-primary fw-semibold">UAE Office</h6>
                <p className="policy-p mb-0">
                  Makerspace Masters Innovations
                  <br /> Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
