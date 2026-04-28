// src/pages/home.js
export function renderHome() {
  const waUrl = "https://wa.me/919840130430?text=";

  return `
    <!-- Premium Blue Hero Section -->
    <section class="hero">
      <div class="hero-blob blob-1"></div>
      <div class="hero-blob blob-2"></div>
      <div class="container split-section">
        <div class="hero-content animate-from-left">
          <div style="display: inline-flex; align-items: center; gap: 0.6rem; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 9999px; padding: 0.35rem 1rem 0.35rem 0.5rem; margin-bottom: 1.5rem; backdrop-filter: blur(4px);">
            <span style="background: var(--c-red); color: #fff; font-size: 0.7rem; font-weight: 800; padding: 0.2rem 0.6rem; border-radius: 9999px; letter-spacing: 1px; text-transform: uppercase;">LIVE</span>
            <span style="color: rgba(255,255,255,0.75); font-size: 0.8rem; font-weight: 600;">India's #1 Experiential Training</span>
          </div>
          <h1>Forging <span class="text-red">Champions</span> &amp; Leaders of Tomorrow</h1>
          <p>Build unshakeable confidence, master powerful communication, and unlock leadership skills that will accelerate your career and life.</p>
          <div style="display: flex; gap: 1rem; margin-top: 2.5rem; flex-wrap: wrap;">
            <a href="${waUrl}I%20want%20to%20Join%20a%20Program" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="hero-join-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              Join Program
            </a>
            <a href="${waUrl}I%20want%20to%20Book%20Counselling" target="_blank" rel="noopener noreferrer" class="btn btn-outline" id="hero-counsel-btn">
              Book Free Call
            </a>
          </div>
          <div class="trust-indicators" style="margin-top: 2.5rem; display: flex; align-items: center; gap: 1.25rem;">
            <div class="avatars avatars-hover" style="display: flex; margin-left: 10px;">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Student" style="width: 38px; height: 38px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.8); margin-left: -10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); cursor: pointer;" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="Professional" style="width: 38px; height: 38px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.8); margin-left: -10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); cursor: pointer;" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Student" style="width: 38px; height: 38px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(255,255,255,0.8); margin-left: -10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); cursor: pointer;" />
            </div>
            <p style="margin: 0; font-size: 0.875rem; color: rgba(255,255,255,0.65); font-weight: 600;">Trusted by <strong style="color: #fff;">1.4L+</strong> Students &amp; Professionals</p>
          </div>
        </div>
        <div class="split-image animate-from-right">
          <img src="/random.png" alt="Dynamic experiential learning in action" style="width: 100%; height: 100%; object-fit: cover;" loading="eager" />
        </div>
      </div>
    </section>

    <!-- Stats Strip — Blue background -->
    <section style="background: var(--gradient-primary); padding: 3rem 0;">
      <div class="container">
        <div class="grid-4">
          <div class="stat-item animate-on-scroll">
            <h2>1.4L+</h2>
            <p>LIVES TOUCHED</p>
          </div>
          <div class="stat-item animate-on-scroll delay-1">
            <h2>275+</h2>
            <p>ORGANISATIONS</p>
          </div>
          <div class="stat-item animate-on-scroll delay-2">
            <h2>12+</h2>
            <p>YEARS EXCELLENCE</p>
          </div>
          <div class="stat-item animate-on-scroll delay-3">
            <h2>24</h2>
            <p>CITIES REACHED</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Shimmer Divider -->
    <div style="padding: 2rem 0; background: var(--c-bg-light);">
      <div class="shimmer-line"></div>
    </div>

    <!-- Services Preview — teaser section linking to /services -->
    <section class="section-pad" style="background: var(--c-bg-light); padding-top: 0;">
      <div class="container">
        <div class="section-head animate-on-scroll">
          <span class="subtitle">What We Offer</span>
          <h2>Four Ways We Transform You</h2>
          <p style="color: var(--c-grey-text); font-size: 1rem; margin-top: 0.75rem; max-width: 580px; margin-left: auto; margin-right: auto;">Every service is built on a foundation of real, experiential learning — not lectures.</p>
        </div>
        <div class="grid-4">

          <div class="card animate-on-scroll" style="cursor: pointer;" onclick="window.history.pushState(null,null,'/services'); window.dispatchEvent(new PopStateEvent('popstate'));">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </div>
            <h3>Counselling</h3>
            <p>Private 1-on-1 sessions to break mental barriers and gain crystal clarity for your future.</p>
            <span style="margin-top: auto; padding-top: 1rem; color: var(--c-blue-mid); font-weight: 700; display: inline-flex; align-items: center; gap: 4px; font-size: 0.875rem;">Explore &rarr;</span>
          </div>

          <div class="card animate-on-scroll delay-1" style="cursor: pointer;" onclick="window.history.pushState(null,null,'/services'); window.dispatchEvent(new PopStateEvent('popstate'));">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </div>
            <h3>Life Coaching</h3>
            <p>Strategic mentorship to set bold goals, build momentum, and design your best life.</p>
            <span style="margin-top: auto; padding-top: 1rem; color: var(--c-blue-mid); font-weight: 700; display: inline-flex; align-items: center; gap: 4px; font-size: 0.875rem;">Explore &rarr;</span>
          </div>

          <div class="card animate-on-scroll delay-2" style="cursor: pointer;" onclick="window.history.pushState(null,null,'/services'); window.dispatchEvent(new PopStateEvent('popstate'));">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h3>Communication Breakthrough</h3>
            <p>Permanently eliminate stage fear. Master body language, voice, and powerful speaking.</p>
            <span style="margin-top: auto; padding-top: 1rem; color: var(--c-blue-mid); font-weight: 700; display: inline-flex; align-items: center; gap: 4px; font-size: 0.875rem;">Explore &rarr;</span>
          </div>

          <div class="card animate-on-scroll delay-3" style="cursor: pointer;" onclick="window.history.pushState(null,null,'/services'); window.dispatchEvent(new PopStateEvent('popstate'));">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </div>
            <h3>Leadership Academy</h3>
            <p>Advanced experiential training for corporates, professionals, and ambitious students.</p>
            <span style="margin-top: auto; padding-top: 1rem; color: var(--c-blue-mid); font-weight: 700; display: inline-flex; align-items: center; gap: 4px; font-size: 0.875rem;">Explore &rarr;</span>
          </div>

        </div>

        <!-- CTA to Services page -->
        <div style="text-align: center; margin-top: 3rem;">
          <a href="/services" data-link class="btn btn-primary" id="home-services-cta" style="padding: 0.95rem 2.8rem; font-size: 0.98rem;">
            View All Services &rarr;
          </a>
        </div>
      </div>
    </section>

    <!-- Why Choose Us — White bg -->
    <section class="section-pad" style="background: var(--c-white);">
      <div class="container">
        <div class="split-section">
          <div class="split-image animate-from-left">
            <img src="/random (2).png" alt="Experiential learning session" loading="lazy" />
          </div>
          <div class="split-content animate-from-right">
            <span class="subtitle">Why SUPERBHUMANS?</span>
            <h2>Purely Experiential Learning</h2>
            <p style="font-size: 1rem; margin-bottom: 1.5rem; color: var(--c-grey-text); line-height: 1.75;">All our training programs are based entirely on games, exercises, and interactive activities — not passive lectures.</p>
            <ul class="check-list">
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-blue-mid)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                100% Practical Implementation
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-blue-mid)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                Proven techniques for permanent change
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c-blue-mid)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                Internationally certified master trainers
              </li>
            </ul>
            <a href="${waUrl}I%20want%20to%20learn%20more%20about%20your%20methods" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="why-us-cta">Free Strategy Session</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials — Deep blue -->
    <section class="section-pad" style="background: var(--gradient-section);">
      <div class="container">
        <div class="section-head on-dark animate-on-scroll">
          <span class="subtitle" style="color: rgba(255,255,255,0.5);">Success Stories</span>
          <h2 style="color: var(--c-white);">Transformations That Speak For Themselves</h2>
        </div>
        <div class="grid-2">
          <article class="card card-dark animate-from-left">
            <p style="font-style: italic; font-size: 1rem; color: rgba(255,255,255,0.82); line-height: 1.75; flex-grow: 1;">"I guarantee — he will produce great results, meet every single expectation you got and your children will love learning in a way you have never seen before."</p>
            <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid rgba(255,255,255,0.08);">
              <h4 style="color: var(--c-brand-accent); margin-bottom: 0.2rem; font-size: 0.95rem;">Clinton Swaine</h4>
              <span style="font-size: 0.82rem; color: rgba(255,255,255,0.45);">Owner &amp; Founder, Frontier Training (World's #1 Experiential Trainer)</span>
            </div>
          </article>
          <article class="card card-dark animate-from-right">
            <p style="font-style: italic; font-size: 1rem; color: rgba(255,255,255,0.82); line-height: 1.75; flex-grow: 1;">"I noticed a 360-degree change in Aastha. She feels like a Champion. She's very focused, got her concentration back, and has absolutely no stage fear now."</p>
            <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid rgba(255,255,255,0.08);">
              <h4 style="color: var(--c-brand-accent); margin-bottom: 0.2rem; font-size: 0.95rem;">CA Tejeswini Rao</h4>
              <span style="font-size: 0.82rem; color: rgba(255,255,255,0.45);">Mother of Aastha (Age 10)</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Final CTA — Light bg -->
    <section class="section-pad" style="text-align: center; background: var(--c-bg-light);">
      <div class="container animate-scale-in">
        <span class="subtitle">Take Action Now</span>
        <h2>Ready to Uplift Your Life?</h2>
        <p style="font-size: 1.05rem; color: var(--c-grey-text); max-width: 560px; margin: 0 auto 2rem;">Join the thousands of individuals who have transformed their lives through SUPERBHUMANS.</p>
        <a href="${waUrl}I%20am%20ready%20to%20uplift%20my%20life!" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="final-cta-btn" style="padding: 1rem 3rem; font-size: 1rem;">
          Chat With Us Directly
        </a>
      </div>
    </section>
  `;
}
