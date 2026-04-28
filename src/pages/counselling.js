// src/pages/counselling.js
export function renderCounselling() {
  const waUrl = "https://wa.me/919840130430?text=";

  return `
    <!-- Page Hero Banner -->
    <div class="page-hero-banner">
      <div class="container animate-on-scroll">
        <span class="subtitle" style="color: var(--c-brand-accent);">1-ON-1 COACHING</span>
        <h1 style="color: white; margin-bottom: 1rem;">Personal <span class="text-gradient">Counselling</span></h1>
        <p style="color: var(--c-grey-light); max-width: 650px; margin: 0 auto 2rem; font-size: 1.15rem; line-height: 1.7;">Regain total mental clarity, unearth hidden potential, and reconstruct your identity with our highly discrete and transformational 1-on-1 strategy sessions.</p>
        <a href="${waUrl}I%20want%20to%20book%20a%20counselling%20session" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="counsel-hero-btn">Book a Session</a>
      </div>
    </div>

    <!-- The Need Setup -->
    <section class="section-pad container">
      <div class="split-section" style="align-items: flex-start;">
        <div class="split-content animate-on-scroll">
          <span class="subtitle">Why It Matters</span>
          <h2>Why Life Coaching?</h2>
          <p style="font-size: 1.05rem; line-height: 1.75; margin-bottom: 1.25rem; color: var(--c-grey-text);">Counselling and life coaching are essentially an intimate study of human psychology and the nuances of the human mind. The real transformation always begins from within.</p>
          <p style="font-size: 1.05rem; line-height: 1.75; margin-bottom: 1.25rem; color: var(--c-grey-text);">Our sessions are designed to pull you out of negative thought spirals, shatter self-limiting beliefs, and propel you into a peak state for achieving both academic and career growth.</p>

          <div class="quote-block animate-on-scroll">
            <p style="margin: 0; font-weight: 600; font-style: italic; font-size: 1.05rem; color: var(--c-navy-blue);">"Transformation is not a future event. It is a present activity."</p>
          </div>
        </div>

        <div class="split-content animate-on-scroll" style="transition-delay: 0.15s;">
          <h3 style="margin-bottom: 1.25rem; font-size: 1.35rem; color: var(--c-navy-blue); padding-bottom: 0.75rem; border-bottom: 2px solid rgba(229,9,20,0.2);">Are you experiencing:</h3>
          <ul class="problem-list">
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Heavy lack of focus or total distraction?
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Inability to cope with academics?
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Behavioral problems &amp; emotional instability?
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              High addiction to gadgets?
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Fears, phobias, or confidence breakdowns?
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Healing Approach -->
    <section class="section-pad" style="background: var(--c-navy-blue); color: var(--c-white); position: relative; overflow: hidden;">
      <div style="position: absolute; top: -80px; right: -80px; width: 350px; height: 350px; background: rgba(229,9,20,0.08); border-radius: 50%; pointer-events: none;"></div>
      <div class="container" style="position: relative; z-index: 1;">
        <div class="section-head animate-on-scroll">
          <span class="subtitle" style="color: var(--c-brand-accent);">Our Process</span>
          <h2 style="color: var(--c-white);">Our Healing Approach</h2>
        </div>
        <div class="grid-3">
          <div class="card animate-on-scroll" style="background: rgba(255,255,255,0.06); border-color: rgba(229,9,20,0.25);">
            <div style="width: 48px; height: 48px; background: var(--gradient-superman); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 1.25rem; font-weight: 800; font-size: 1.15rem; color: white;">1</div>
            <h3 style="color: var(--c-brand-accent);">Assessment</h3>
            <p style="color: var(--c-grey-light);">We conduct a deep, non-judgmental analysis of behavioral patterns to uncover the root cause.</p>
          </div>
          <div class="card animate-on-scroll" style="background: rgba(255,255,255,0.06); border-color: rgba(229,9,20,0.25); transition-delay: 0.1s;">
            <div style="width: 48px; height: 48px; background: var(--gradient-superman); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 1.25rem; font-weight: 800; font-size: 1.15rem; color: white;">2</div>
            <h3 style="color: var(--c-brand-accent);">Action Plan</h3>
            <p style="color: var(--c-grey-light);">We map out a stringent, highly specific action plan for mindset shifting tailored to the individual.</p>
          </div>
          <div class="card animate-on-scroll" style="background: rgba(255,255,255,0.06); border-color: rgba(229,9,20,0.25); transition-delay: 0.2s;">
            <div style="width: 48px; height: 48px; background: var(--gradient-superman); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 1.25rem; font-weight: 800; font-size: 1.15rem; color: white;">3</div>
            <h3 style="color: var(--c-brand-accent);">Execution</h3>
            <p style="color: var(--c-grey-light);">Continuous support and highly monitored execution ensuring permanent, positive psychological change.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom CTA -->
    <section class="section-pad" style="text-align: center; background: linear-gradient(160deg, var(--c-bg-light), #FFF0F0);">
      <div class="container animate-on-scroll">
        <span class="subtitle">Act Now</span>
        <h2>Speak to an Expert Today</h2>
        <p style="font-size: 1.1rem; color: var(--c-grey-text); max-width: 600px; margin: 0 auto 2rem;">Ready to address these challenges head-on? Book your confidential introductory consultation immediately.</p>
        <a href="${waUrl}I%20urgently%20wish%20to%20reserve%20a%20counselling%20meeting%20slot" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="counsel-final-cta" style="padding: 1.2rem 3rem; font-size: 1.1rem;">Schedule Discovery Call</a>
      </div>
    </section>
  `;
}
