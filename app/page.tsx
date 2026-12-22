// @ts-nocheck
'use client';

import { useEffect } from 'react';
import './redesign.css';

export default function Home() {
  useEffect(() => {
    var progressBar = document.getElementById("progress-bar");
      function updateProgress(){
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        progressBar.style.width = pct + "%";
      }
      window.addEventListener("scroll", updateProgress, { passive:true });
      window.addEventListener("resize", updateProgress);
      updateProgress();

      var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
      if("IntersectionObserver" in window){
        var spy = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if(entry.isIntersecting){
              navLinks.forEach(function(link){
                link.classList.toggle("active", link.getAttribute("data-nav") === entry.target.id);
              });
            }
          });
        }, { rootMargin:"-35% 0px -55% 0px" });
        ["journey","projects","edge","contact"].forEach(function(id){
          var el = document.getElementById(id);
          if(el) spy.observe(el);
        });
      }

      /* guided stepper: why the numbers don't match */
      var steps = [
        { check:"Step 1 · Ad partner", title:"What the network claims",
          text:"I start with the partner’s numbers and check <strong>click and install definitions, time zones and dedup windows</strong>. Often, two systems are simply counting different things." },
        { check:"Step 2 · AppsFlyer", title:"Attribution & postbacks",
          text:"Next, what AppsFlyer attributed. I check <strong>attribution windows, postbacks and rejected events</strong> to see what was lost - and whether it should have been." },
        { check:"Step 3 · BigQuery tables", title:"Our data warehouse",
          text:"Then our own tables. I look for <strong>late events, broken joins and filters</strong> that quietly drop rows on the way to the final data." },
        { check:"Step 4 · Dashboard", title:"What stakeholders see",
          text:"Finally, the dashboard. I check <strong>date grain, cohort vs. event date and measure logic</strong>. If it matches the tables, the number is real - and someone owns it." }
      ];
      var nodes = Array.prototype.slice.call(document.querySelectorAll(".step-node"));
      var fillEl = document.getElementById("stepper-fill");
      var panelEl = document.getElementById("flow-panel");
      var checkEl = document.getElementById("flow-check");
      var countEl = document.getElementById("flow-count");
      var titleEl = document.getElementById("flow-title");
      var textEl = document.getElementById("flow-text");
      var prevBtn = document.getElementById("flow-prev");
      var nextBtn = document.getElementById("flow-next");
      var dots = Array.prototype.slice.call(document.querySelectorAll("#flow-dots i"));
      var currentStep = 0;
      function selectStep(i){
        currentStep = Math.max(0, Math.min(steps.length - 1, i));
        nodes.forEach(function(node, j){
          var dot = node.querySelector(".node-dot");
          node.classList.toggle("done", j < currentStep);
          if(j === currentStep){ node.setAttribute("aria-current", "step"); }
          else { node.removeAttribute("aria-current"); }
          dot.textContent = j < currentStep ? "✓" : String(j + 1);
        });
        fillEl.style.width = (currentStep / (steps.length - 1) * 100) + "%";
        checkEl.textContent = steps[currentStep].check;
        countEl.textContent = (currentStep + 1) + " / " + steps.length;
        titleEl.textContent = steps[currentStep].title;
        textEl.innerHTML = steps[currentStep].text;
        dots.forEach(function(d, j){ d.classList.toggle("on", j === currentStep); });
        prevBtn.disabled = currentStep === 0;
        nextBtn.innerHTML = currentStep === steps.length - 1 ? "↺ Start over" : "Next step →";
        panelEl.classList.remove("swap");
        void panelEl.offsetWidth;
        panelEl.classList.add("swap");
      }
      nodes.forEach(function(node, i){
        node.addEventListener("click", function(){ selectStep(i); });
      });
      prevBtn.addEventListener("click", function(){ selectStep(currentStep - 1); });
      nextBtn.addEventListener("click", function(){
        selectStep(currentStep === steps.length - 1 ? 0 : currentStep + 1);
      });
      document.getElementById("stepper").addEventListener("keydown", function(e){
        if(e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var next = currentStep + (e.key === "ArrowRight" ? 1 : -1);
        if(next < 0 || next >= steps.length) return;
        e.preventDefault();
        selectStep(next);
        nodes[next].focus();
      });
      selectStep(0);

      /* project picker: all projects, or one project at a time */
      var filters = Array.prototype.slice.call(document.querySelectorAll(".filter"));
      var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
      var projectCount = document.getElementById("project-count");
      filters.forEach(function(f){
        f.addEventListener("click", function(){
          filters.forEach(function(x){ x.setAttribute("aria-pressed", x === f ? "true" : "false"); });
          var key = f.getAttribute("data-filter"), visible = 0;
          cards.forEach(function(c){
            var show = key === "all" || c.getAttribute("data-project") === key;
            c.classList.toggle("hidden", !show);
            if(show) visible++;
          });
          projectCount.textContent = visible === cards.length
            ? "Showing all " + cards.length + " projects"
            : "Showing 1 of " + cards.length + " projects";
        });
      });

      Array.prototype.slice.call(document.querySelectorAll(".expand-btn")).forEach(function(btn){
        btn.addEventListener("click", function(){
          var details = btn.parentElement.querySelector(".card-details");
          var expanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", expanded ? "false" : "true");
          if(details) details.hidden = expanded;
        });
      });
  }, []);

  return (
    <>
      <nav aria-label="Main">
        <div className="wrap nav-in">
          <a className="brand" href="#top">David<span className="dot">.</span><small>Personal portfolio</small></a>
          <div className="nav-links">
            <a href="#journey" data-nav="journey">My journey</a>
            <a href="#projects" data-nav="projects">Projects</a>
            <a href="#edge" data-nav="edge">My edge</a>
            <a className="cta" href="#contact" data-nav="contact">Contact</a>
          </div>
        </div>
        <div className="progress" aria-hidden="true"><i id="progress-bar"></i></div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap hero-in">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow"><i aria-hidden="true"></i>Personal portfolio · Currently at Tango</span>
              <h1>Hi, I’m David.<span className="role">Marketing Data Analyst <span className="amp">&amp;</span> <span className="accent">AI Engineer</span></span></h1>
              <p className="lede">I connect <strong>marketing</strong>, <strong>analytics</strong>, and <strong>AI engineering</strong> to turn hard growth questions into decisions teams can trust - and build the systems that keep those answers reliable.</p>
              <div className="hats" aria-label="My two roles at Tango">
                <span className="hat"><b>1</b>Marketing Data Analyst · UA &amp; attribution</span>
                <span className="hat"><b>2</b>AI Engineer · skills &amp; automation</span>
              </div>
            </div>

            <figure className="photo-card">
              <img src="/logos/myphoto.jpg" alt="Portrait of David smiling, wearing a white shirt" width="660" height="825" />
              <figcaption>
                <span><b>David</b><span>Marketing analytics · Tango</span></span>
                <span className="photo-badge">Jan 2025 - Present</span>
              </figcaption>
            </figure>

            <div className="hero-actions">
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#journey">Start with my journey ↓</a>
                <a className="btn btn-ghost" href="#projects">Jump to projects</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="journey">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">01</span>
              <div>
                <h2>My journey</h2>
                <p>Where I work now, how big it is, and what I do there - <strong>then where I started.</strong></p>
              </div>
            </div>

            <article className="tango-card">
              <div className="job-top"><span className="date-pill">Jan 2025 - Present</span><span className="current-pill">Current position</span></div>
              <h3>Currently, I’m working at Tango</h3>
              <p className="job-role">Marketing Data Analyst (UA &amp; Attribution) + AI Engineer</p>
              <p className="job-intro">Tango is a live-streaming platform. I own its acquisition data end to end: from ad partners and AppsFlyer to the dashboards the UA and growth teams use every day.</p>

              <div className="scale">
                <p className="scale-label">The scale <span>- context for everything below</span></p>
                <div className="stats" aria-label="Scale at Tango">
                  <div className="stat"><b>~10M</b><span>Monthly active users</span></div>
                  <div className="stat"><b>~2M</b><span>Daily active users</span></div>
                  <div className="stat"><b>~$8M<em>/mo</em></b><span>UA budget managed</span></div>
                </div>
              </div>

              <div className="role-timeline">
                <h4>What I do there</h4>
                <ol className="tl">
                  <li>
                    <span className="node">1</span>
                    <b>Own the numbers behind acquisition<span className="hat-tag">Hat 1 · Marketing Data Analyst</span></b>
                    <p>I build and maintain the BigQuery pipelines, LookML dashboards and Airflow jobs behind daily UA and growth reporting.</p>
                  </li>
                  <li>
                    <span className="node">2</span>
                    <b>Investigate why numbers don’t match<span className="hat-tag">Hat 1 · Marketing Data Analyst</span></b>
                    <p>I trace gaps between ad partners, AppsFlyer and our data until I find the cause. See the flow below.</p>
                  </li>
                  <li>
                    <span className="node">3</span>
                    <b>Lead retargeting, LTV &amp; ROAS analysis<span className="hat-tag">Hat 1 · Marketing Data Analyst</span></b>
                    <p>I measure cohort value and audiences, and set the targets behind spend decisions. Retargeting is Project #1 below.</p>
                  </li>
                  <li className="ai">
                    <span className="node">4</span>
                    <b>Turn my playbooks into AI tools<span className="hat-tag">Hat 2 · AI Engineer</span></b>
                    <p>I turn my playbooks into reusable AI skills and automations - including TED, Tango’s company-wide AI data analyst (Project #2 below).</p>
                  </li>
                </ol>
              </div>
            </article>

            <div className="flow-card" aria-label="Interactive flow: tracing why attribution numbers don't match">
              <h3>“Why don’t the numbers match?”</h3>
              <p className="flow-intro">The question I hear most. Every install passes through <strong>four systems</strong> before it reaches a dashboard, and a gap can appear at any step. Follow one through:</p>

              <div className="stepper" id="stepper" role="group" aria-label="Attribution flow - choose a step">
                <div className="stepper-track" aria-hidden="true"><i id="stepper-fill"></i></div>
                <button className="step-node" type="button" data-step="0" aria-current="step">
                  <span className="node-dot" aria-hidden="true">1</span>
                  <span className="node-label">Ad partner</span>
                  <span className="node-sub">What the network reports</span>
                </button>
                <button className="step-node" type="button" data-step="1">
                  <span className="node-dot" aria-hidden="true">2</span>
                  <span className="node-label">AppsFlyer</span>
                  <span className="node-sub">Attribution &amp; postbacks</span>
                </button>
                <button className="step-node" type="button" data-step="2">
                  <span className="node-dot" aria-hidden="true">3</span>
                  <span className="node-label">BigQuery tables</span>
                  <span className="node-sub">Our warehouse</span>
                </button>
                <button className="step-node" type="button" data-step="3">
                  <span className="node-dot" aria-hidden="true">4</span>
                  <span className="node-label">Dashboard</span>
                  <span className="node-sub">What stakeholders see</span>
                </button>
              </div>

              <div className="flow-panel" id="flow-panel">
                <div className="flow-panel-body" aria-live="polite">
                  <div className="flow-panel-top">
                    <span className="check" id="flow-check">Step 1 · Ad partner</span>
                    <span className="flow-count" id="flow-count">1 / 4</span>
                  </div>
                  <h4 id="flow-title">What the network claims</h4>
                  <p id="flow-text"></p>
                </div>
                <div className="flow-nav">
                  <button className="flow-btn prev" type="button" id="flow-prev" disabled>← Back</button>
                  <div className="flow-dots" id="flow-dots" aria-hidden="true"><i className="on"></i><i></i><i></i><i></i></div>
                  <button className="flow-btn next" type="button" id="flow-next">Next step →</button>
                </div>
              </div>
            </div>

            <article className="prev-card">
              <div>
                <div className="job-top"><span className="date-pill">Sep 2022 - Jan 2025</span></div>
                <h3>Prime Minister’s Office</h3>
                <p className="job-role">Data analysis</p>
              </div>
              <p>This is where I learned to turn data into clear, useful answers. At Tango, I took the next step: <strong>instead of answering each question once, I build the pipelines, dashboards and automations that keep answering it.</strong></p>
            </article>

            <div className="next-cue"><a href="#projects"><small>Next</small> Projects at Tango <span aria-hidden="true">↓</span></a></div>
          </div>
        </section>

        <section id="projects" className="section-band">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">02</span>
              <div>
                <h2>Projects at Tango</h2>
                <p>Five projects, starting with <strong>#1 Retargeting</strong> and <strong>#2 TED</strong>. See them all, or pick a single project - and open any card for the problem, what I built and the impact.</p>
              </div>
            </div>

            <div className="project-tools">
              <div className="filters" role="group" aria-label="Choose a project">
                <button className="filter" type="button" data-filter="all" aria-pressed="true">All projects</button>
                <button className="filter" type="button" data-filter="retargeting" aria-pressed="false">1 · Retargeting</button>
                <button className="filter" type="button" data-filter="ted" aria-pressed="false">2 · TED</button>
                <button className="filter" type="button" data-filter="attribution-skill" aria-pressed="false">3 · Attribution AI skill</button>
                <button className="filter" type="button" data-filter="app-web-ltv" aria-pressed="false">4 · App + web LTV</button>
                <button className="filter" type="button" data-filter="appsflyer-events" aria-pressed="false">5 · AppsFlyer events</button>
              </div>
              <span className="project-count" id="project-count" aria-live="polite">Showing all 5 projects</span>
            </div>

            <div className="cards" id="cards">
              <article className="card featured" data-project="retargeting">
                <div className="card-top"><span className="idx">P.01</span></div>
                <h3>Retargeting</h3>
                <p className="card-summary"><strong>Outcome:</strong> retargeting the team fully controls, from audience to final result.</p>
                <button className="expand-btn" type="button" aria-expanded="true"><span>Problem → build → impact</span><span className="chev" aria-hidden="true">⌄</span></button>
                <div className="card-details"><dl className="pbi">
                  <div><dt>Problem</dt><dd>Retargeting needed the right audiences, correct attribution, clear targets and a reliable way to measure results.</dd></div>
                  <div><dt>What I built</dt><dd><ul>
                    <li>Audiences measured in BigQuery and imported to Google Ads</li>
                    <li>Attribution set up so retargeted conversions count correctly</li>
                    <li>Dashboards and targets to measure performance</li>
                  </ul></dd></div>
                  <div><dt>Impact</dt><dd>Retargeting now runs on warehouse data - not one-off exports - with results the team can trust.</dd></div>
                </dl></div>
              </article>
              <article className="card featured" data-project="ted">
                <div className="card-top"><span className="idx">P.02</span></div>
                <h3>TED</h3>
                <p className="card-summary"><strong>Outcome:</strong> Tango’s company-wide AI data analyst. I own its marketing domain.</p>
                <button className="expand-btn" type="button" aria-expanded="false"><span>Problem → build → impact</span><span className="chev" aria-hidden="true">⌄</span></button>
                <div className="card-details" hidden><dl className="pbi">
                  <div><dt>Problem</dt><dd>A company-wide AI analyst needs one shared set of metric definitions and data rules. Without it, every answer depends on who wrote the SQL.</dd></div>
                  <div><dt>What I built</dt><dd><ul>
                    <li>A semantic layer of metric definitions and data rules</li>
                    <li>Orchestrated skills that write, run and validate SQL</li>
                    <li>A feedback loop that keeps improving it</li>
                  </ul></dd></div>
                  <div><dt>Impact</dt><dd>I was deeply involved in building TED and own its marketing domain: acquisition and attribution, paid vs. organic, app + web, and AppsFlyer postbacks.</dd></div>
                </dl></div>
              </article>
              <article className="card" data-project="attribution-skill">
                <div className="card-top"><span className="idx">P.03</span></div>
                <h3>Attribution gaps, packaged as an AI skill</h3>
                <p className="card-summary"><strong>Outcome:</strong> repeat questions answered in minutes, with a clear owner.</p>
                <button className="expand-btn" type="button" aria-expanded="false"><span>Problem → build → impact</span><span className="chev" aria-hidden="true">⌄</span></button>
                <div className="card-details" hidden><dl className="pbi">
                  <div><dt>Problem</dt><dd>Partner, AppsFlyer and dashboard numbers disagree - and nobody knows where the installs were lost, or who should fix it.</dd></div>
                  <div><dt>What I built</dt><dd>A step-by-step method - the flow above - packaged as a reusable AI skill for the UA team.</dd></div>
                  <div><dt>Impact</dt><dd>Every check ends with a ticket-ready answer and a named owner.</dd></div>
                </dl></div>
              </article>
              <article className="card" data-project="app-web-ltv">
                <div className="card-top"><span className="idx">P.04</span></div>
                <h3>One app + web view of attribution and LTV</h3>
                <p className="card-summary"><strong>Outcome:</strong> one cohort view for LTV, ARPU and ARPPU.</p>
                <button className="expand-btn" type="button" aria-expanded="false"><span>Problem → build → impact</span><span className="chev" aria-hidden="true">⌄</span></button>
                <div className="card-details" hidden><dl className="pbi">
                  <div><dt>Problem</dt><dd>App and web data sat apart from purchases, so cohort value was split across two incomplete views.</dd></div>
                  <div><dt>What I built</dt><dd>One model that joins app and web attribution with purchases.</dd></div>
                  <div><dt>Impact</dt><dd>One cohort view UA can bid against with confidence.</dd></div>
                </dl></div>
              </article>
              <article className="card" data-project="appsflyer-events">
                <div className="card-top"><span className="idx">P.05</span></div>
                <h3>Sending conversion events to AppsFlyer</h3>
                <p className="card-summary"><strong>Outcome:</strong> networks learn to find paying users, not just installs.</p>
                <button className="expand-btn" type="button" aria-expanded="false"><span>Problem → build → impact</span><span className="chev" aria-hidden="true">⌄</span></button>
                <div className="card-details" hidden><dl className="pbi">
                  <div><dt>Problem</dt><dd>Ad networks optimize using the signals they receive. Incomplete signals lead to worse targeting.</dd></div>
                  <div><dt>What I built</dt><dd>Queries that send purchase, first-purchase and uninstall events back to AppsFlyer, grouped by user persona.</dd></div>
                  <div><dt>Impact</dt><dd>Better signals in. Better optimization out.</dd></div>
                </dl></div>
              </article>
            </div>
            <div className="next-cue"><a href="#edge"><small>Next</small> My edge <span aria-hidden="true">↓</span></a></div>
          </div>
        </section>

        <section id="edge">
          <div className="wrap">
            <div className="edge">
              <div className="sec-head">
                <span className="sec-num">03</span>
                <div><h2>My edge</h2><p>Many analysts can read a dashboard. <strong>Here’s what sets me apart.</strong></p></div>
              </div>
              <div className="edge-grid">
                <div className="edge-item"><span className="e-num">/ 01</span><h3>Analyst and builder in one</h3><p>I don’t just find the problem. <strong>I fix it in the pipeline, the model and the dashboard.</strong></p></div>
                <div className="edge-item"><span className="e-num">/ 02</span><h3>Deep UA domain knowledge</h3><p>I know how installs and purchases move from ad partners through AppsFlyer into our warehouse - so I find <strong>the real cause of a gap, fast.</strong></p></div>
                <div className="edge-item"><span className="e-num">/ 03</span><h3>AI-native workflow</h3><p>My playbooks become <strong>AI skills and automations</strong>, like TED, that the whole team can reuse.</p></div>
                <div className="edge-item"><span className="e-num">/ 04</span><h3>Clear communication</h3><p>A <strong>clear headline, the key numbers, the likely cause and the next step</strong> - with an honest line between an early signal and a real trend.</p></div>
              </div>
              <div className="skills-strip">
                <h3>The toolbox</h3>
                <ul className="chips">
                  <li>SQL (BigQuery)</li><li>Airflow</li><li>Python</li><li>Google Apps Script</li>
                  <li>LookML / Looker</li><li>AppsFlyer</li><li>Google Ads</li>
                  <li>Attribution &amp; postback logic</li><li>Cohort LTV / ROAS</li><li>Retargeting</li>
                  <li>Server-to-server events</li><li>Data-quality testing</li><li>AI skills &amp; automation</li>
                </ul>
              </div>
              <div className="next-cue"><a href="#contact"><small>Finally</small> Let’s talk <span aria-hidden="true">↓</span></a></div>
            </div>
          </div>
        </section>

        <section id="contact" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="contact-card">
              <div>
                <h2>Let’s talk about <span className="accent">your numbers.</span></h2>
                <p>An attribution gap no one can explain? A dashboard no one trusts? A manual task that should be automated? I’m happy to compare notes.</p>
              </div>
              <div>
                <div className="contact-actions">
                  <a className="btn btn-primary" href="mailto:scali0506@gmail.com">✉{"\u00a0"} Email me</a>
                  <a className="btn btn-ghost" href="https://www.linkedin.com/in/david-scali" target="_blank" rel="noopener noreferrer">in{"\u00a0"}·{"\u00a0"}LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot-in">
          <span>David · Marketing Data Analyst &amp; AI Engineer · Tango</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
