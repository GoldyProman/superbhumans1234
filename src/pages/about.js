// src/pages/about.js
export function renderAbout() {
  const waUrl = "https://wa.me/919840130430?text=";

  return `
    <!-- Page Hero Banner -->
    <div class="page-hero-banner">
      <div class="container animate-on-scroll">
        <span class="subtitle" style="color: var(--c-red);">SUPERBHUMANS</span>
        <h1 style="color: white; margin-bottom: 1rem;">About <span style="color: var(--c-red);">SUPERBHUMANS</span></h1>
        <p style="color: rgba(255,255,255,0.78); max-width: 600px; margin: 0 auto; font-size: 1.15rem; line-height: 1.7;">Transforming minds through high-end experiential coaching and unlocking the true leadership potential inside every individual.</p>
      </div>
    </div>

    <!-- Main Story Cards -->
    <section class="section-pad container">
      <div class="grid-3">

        <div class="card animate-on-scroll">
          <div class="card-icon">
            <svg style="width: 28px; height: 28px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </div>
          <h3>Who We Are</h3>
          <p>We are India's fastest-growing training and coaching company, dedicated exclusively to working with ambitious young students and professionals to achieve peak performance in their life and careers.</p>
        </div>

        <div class="card animate-on-scroll" style="transition-delay: 0.1s;">
          <div class="card-icon">
            <svg style="width: 28px; height: 28px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <h3>What We Do</h3>
          <p>We systematically unleash the hidden potential embedded within every individual. By channelizing energy into constructive directions, we forge the champions and leaders of tomorrow.</p>
        </div>

        <div class="card animate-on-scroll" style="transition-delay: 0.2s;">
          <div class="card-icon">
            <svg style="width: 28px; height: 28px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h3>How We Do It</h3>
          <p>All our training methodologies are rigorously experiential, based practically on games, activities, and interaction. We heavily enforce a philosophy of 100% doing and learning.</p>
        </div>

      </div>
    </section>

    <!-- SCM Feature -->
    <section class="section-pad" style="background: var(--c-bg-light);">
      <div class="container split-section">
        <div class="split-content animate-on-scroll">
          <span class="subtitle">Featured Programme</span>
          <h2>Secret of Children's Mind (SCM)</h2>
          <p style="font-size: 1.05rem; margin-bottom: 1.5rem; color: var(--c-grey-text); line-height: 1.75;">Understanding a child requires patience, empathy, and insight. Our SCM program delves deep into cognitive and emotional development. We replace traditional rote methods with dynamic approaches that nurture their innate abilities, helping them overcome fears confidently.</p>
          <ul class="check-list">
            <li>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              Cognitive Skill Development
            </li>
            <li>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              Emotional Intelligence Training
            </li>
            <li>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              Confidence &amp; Stage Fear Elimination
            </li>
          </ul>
        </div>
        <div class="split-image animate-on-scroll" style="transition-delay: 0.2s;">
          <img src="/scm(secret of childrens mind).png" alt="Secret of Childrens Mind Training" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Corporate Excellence -->
    <section class="section-pad" style="background: var(--c-white);">
      <div class="container split-section" style="flex-direction: row-reverse;">
        <div class="split-content animate-on-scroll">
          <span class="subtitle">Corporate Training</span>
          <h2>Corporate Excellence &amp; Leadership</h2>
          <p style="font-size: 1.05rem; margin-bottom: 1.5rem; color: var(--c-grey-text); line-height: 1.75;">For organizations in a fast-paced corporate world, aligning team goals with individual potential is the key to groundbreaking success. SUPERBHUMANS brings vibrant experiential training directly to corporate teams. We optimize team dynamics and construct a strong culture of true productivity.</p>
          <a href="${waUrl}I%20want%20to%20elevate%20my%20corporate%20team" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="about-corporate-cta">Elevate Your Team</a>
        </div>
        <div class="split-image animate-on-scroll">
          <img src="/corporate.png" alt="Corporate Leadership Training" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Train the Trainer -->
    <section class="section-pad" style="background: var(--c-bg-light);">
      <div class="container split-section">
        <div class="split-content animate-on-scroll">
          <span class="subtitle">Trainer Development</span>
          <h2>Training the Trainers</h2>
          <p style="font-size: 1.05rem; margin-bottom: 1.5rem; color: var(--c-grey-text); line-height: 1.75;">A great coach can ignite a thousand minds. Our 'Training the Trainers' module empowers educators, mentors, and aspiring coaches with dynamic methodologies. We teach you how to command a room, deeply engage any audience, and facilitate real transformations.</p>
          <a href="${waUrl}I%20want%20to%20know%20about%20Train%20the%20Trainer" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="about-trainer-cta">Learn More</a>
        </div>
        <div class="split-image animate-on-scroll" style="transition-delay: 0.2s;">
          <img src="/train the trainer.png" alt="Training the Trainers Event" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Parent Coaching -->
    <section class="section-pad" style="background: var(--c-white);">
      <div class="container split-section" style="flex-direction: row-reverse;">
        <div class="split-content animate-on-scroll">
          <span class="subtitle">Parent Support</span>
          <h2>Parent Coaching</h2>
          <p style="font-size: 1.05rem; margin-bottom: 1.5rem; color: var(--c-grey-text); line-height: 1.75;">Behind every brilliant child is a support network that truly understands them. Our tailored Parent Coaching bridges the communication gap between generations. By equipping parents with essential tools to effectively connect and guide, we foster a harmonious home environment.</p>
          <a href="${waUrl}I%20want%20to%20discover%20Parent%20Coaching" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="about-parent-cta">Discover Parent Coaching</a>
        </div>
        <div class="split-image animate-on-scroll">
          <img src="/parents.png" alt="Parent Coaching Sessions" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Comprehensive Programmes Catalog -->
    <section class="section-pad" style="background: var(--c-dark-bg); color: var(--c-white); position: relative; overflow: hidden;">
      <!-- Decorative blobs -->
      <div style="position: absolute; top: -100px; right: -100px; width: 400px; height: 400px; background: rgba(229,9,20,0.08); border-radius: 50%; pointer-events: none;"></div>
      <div style="position: absolute; bottom: -80px; left: -80px; width: 300px; height: 300px; background: rgba(255,255,255,0.03); border-radius: 50%; pointer-events: none;"></div>
      <div class="container" style="position: relative; z-index: 1;">
        <div class="section-head animate-on-scroll">
          <span class="subtitle" style="color: var(--c-brand-accent);">All Offerings</span>
          <h2 style="color: var(--c-white);">Our Complete Training Catalog</h2>
        </div>
        <div class="grid-3">

          <div class="card animate-on-scroll" style="background: rgba(255,255,255,0.05); border-color: rgba(229,9,20,0.2);">
            <h3 style="color: var(--c-white);">Children and Youth</h3>
            <p style="color: var(--c-grey-light);">Discovering success habits and unlocking robust potential early on uniquely for kids.</p>
            <a href="${waUrl}Tell%20me%20about%20Children%20Programmes" target="_blank" style="color: var(--c-brand-accent); font-weight: 700; margin-top: auto; padding-top: 1rem; display: inline-flex; align-items: center; gap: 4px; font-size: 0.9rem;">Find Out More &rarr;</a>
          </div>

          <div class="card animate-on-scroll" style="background: rgba(255,255,255,0.05); border-color: rgba(229,9,20,0.2); transition-delay: 0.1s;">
            <h3 style="color: var(--c-white);">School Training</h3>
            <p style="color: var(--c-grey-light);">Integrating life and study skills seamlessly into the academic environment for supreme readiness.</p>
            <a href="${waUrl}Tell%20me%20about%20School%20Training" target="_blank" style="color: var(--c-brand-accent); font-weight: 700; margin-top: auto; padding-top: 1rem; display: inline-flex; align-items: center; gap: 4px; font-size: 0.9rem;">Find Out More &rarr;</a>
          </div>

          <div class="card animate-on-scroll" style="background: rgba(255,255,255,0.05); border-color: rgba(229,9,20,0.2); transition-delay: 0.2s;">
            <h3 style="color: var(--c-white);">College Students</h3>
            <p style="color: var(--c-grey-light);">High-impact guidance to build ultimate presentation, interview, and core confidence skills.</p>
            <a href="${waUrl}Tell%20me%20about%20College%20Student%20Training" target="_blank" style="color: var(--c-brand-accent); font-weight: 700; margin-top: auto; padding-top: 1rem; display: inline-flex; align-items: center; gap: 4px; font-size: 0.9rem;">Find Out More &rarr;</a>
          </div>

        </div>
      </div>
    </section>

    <!-- Bottom CTA -->
    <section class="section-pad" style="text-align: center; background: linear-gradient(160deg, var(--c-bg-light), #FFF0F0);">
      <div class="container animate-on-scroll">
        <span class="subtitle">Get Started</span>
        <h2>Let's Ignite Your Potential Today</h2>
        <p style="font-size: 1.1rem; color: var(--c-grey-text); max-width: 650px; margin: 0 auto 2rem;">Take the first step towards a massive shift in how you communicate and lead. Contact the SUPERBHUMANS premium coaching staff immediately.</p>
        <a href="${waUrl}I%20want%20to%20find%20my%20program" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="about-final-cta" style="padding: 1.2rem 3rem; font-size: 1.1rem;">Start Your Journey</a>
      </div>
    </section>
  `;
}
