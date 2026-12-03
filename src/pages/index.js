import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const modules = [
  ['01','Strategy & Market','Business-line strategy, customer profiles, market priorities and planning.','/playbook/strategy'],
  ['02','Website Growth','Website structure, SEO, conversion paths and digital acquisition.','/playbook/website'],
  ['03','Social Media','Channel strategy, content operations and publishing standards.','/playbook/social'],
  ['04','Lead Generation','Inbound and outbound channels, prospect sourcing and campaign execution.','/playbook/lead-generation'],
  ['05','Lead Qualification','Company verification, fit assessment, scoring and routing.','/playbook/lead-qualification'],
  ['06','Sales Operations','Outreach, follow-up, opportunity progression and quotation workflows.','/playbook/sales'],
  ['07','Customer Management','Account ownership, relationship history and customer lifecycle.','/playbook/customer-management'],
  ['08','SOP & Training','Role-based operating procedures, onboarding and capability development.','/playbook/sop'],
  ['09','Performance & Review','Team scorecards, channel metrics and management review cadence.','/playbook/performance'],
];

function ModuleCard({item}) {
  return <Link className="module-card" to={item[3]}>
    <span className="module-number">{item[0]} / PLAYBOOK MODULE</span>
    <h3>{item[1]}</h3>
    <p>{item[2]}</p>
    <span className="module-arrow">Explore module ↗</span>
  </Link>;
}

export default function Home() {
  return <Layout title="Global Growth Playbook" description="URANUS global growth knowledge and execution workspace">
    <header className="hero-uranus">
      <div className="hero-inner">
        <div className="hero-kicker">URANUS · GLOBAL WHEEL BUSINESS</div>
        <h1>Global Growth<br/>Playbook</h1>
        <p>A structured operating system for global market development, customer acquisition, sales execution and team performance.</p>
        <div className="hero-actions">
          <Link className="hero-primary" to="/playbook">Open the Playbook</Link>
          <Link className="hero-secondary" to="/playbook/strategy">Explore Strategy</Link>
        </div>
      </div>
    </header>
    <main>
      <section className="home-section">
        <div className="section-eyebrow">KNOWLEDGE · EXECUTION · REVIEW</div>
        <h2 className="section-heading">One workspace. Nine operating modules.</h2>
        <div className="module-grid">{modules.map(item=><ModuleCard key={item[0]} item={item}/>)}</div>
      </section>
      <section className="principle-band">
        <div className="home-section">
          <div className="section-eyebrow">OPERATING PRINCIPLES</div>
          <h2 className="section-heading">Built for clear ownership and measurable execution.</h2>
          <div className="principle-grid">
            <div><strong>Four business lines</strong><span>Distinct customer profiles, acquisition paths and commercial boundaries.</span></div>
            <div><strong>One knowledge source</strong><span>Markdown documents versioned and reviewed through GitHub.</span></div>
            <div><strong>Role-based access</strong><span>Management and execution permissions designed around real responsibilities.</span></div>
            <div><strong>Continuous review</strong><span>Execution quality measured through operating metrics and review cadence.</span></div>
          </div>
        </div>
      </section>
    </main>
  </Layout>;
}
