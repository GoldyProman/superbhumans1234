// src/pages/online-training.js
export function renderOnlineTraining() {
  const waUrl = "https://wa.me/919840130430?text=";

  const programs = [
    {
      id: 'superbbrain',
      emoji: '🔹',
      name: 'SUPERBbrain',
      tagline: 'Unlock Your Brain\'s Full Potential',
      badge: null,
      description: 'Online program to develop focus, concentration, and unlock brain potential.',
      highlights: [
        'Brain gym & neurobics',
        'Memory enhancement techniques',
        'Understanding brain function',
        'Brain health habits',
        'Live sessions with activities & games',
        'Scientifically backed methods'
      ],
      accent: '#1E3A8A',
      accentLight: 'rgba(30,58,138,0.08)',
      waMsg: 'I%20want%20to%20know%20more%20about%20SUPERBbrain%20program'
    },
    {
      id: 'superbbrain-plus',
      emoji: '🔹',
      name: 'SUPERBbrain PLUS',
      tagline: 'Advanced Brain & Mind Training',
      badge: 'Only for SUPERBbrain Graduates',
      description: 'Advanced brain & mind training program for SUPERBbrain graduates.',
      highlights: [
        'Focus & concentration exercises',
        'Creativity activation techniques',
        'Mind-body connection',
        'NLP-based positivity methods',
        'Subconscious reprogramming',
        'Certification program'
      ],
      accent: '#6D28D9',
      accentLight: 'rgba(109,40,217,0.08)',
      waMsg: 'I%20want%20to%20know%20more%20about%20SUPERBbrain%20PLUS%20program'
    },
    {
      id: 'superbenglish',
      emoji: '🔹',
      name: 'SUPERBenglish & SUPERBcommunication',
      tagline: 'Speak Confidently. Communicate Powerfully.',
      badge: null,
      description: 'Improve English speaking and communication skills with certified trainers.',
      highlights: [
        'Speak confidently',
        'Powerful communication techniques',
        'Pronunciation, vocabulary & grammar',
        'Personality & image enhancement',
        'Certification program'
      ],
      accent: '#047857',
      accentLight: 'rgba(4,120,87,0.08)',
      waMsg: 'I%20want%20to%20know%20more%20about%20SUPERBenglish%20and%20SUPERBcommunication'
    },
    {
      id: 'soulful-parenting',
      emoji: '🔹',
      name: 'SOULFUL PARENTING',
      tagline: '10-Day Online Parenting Workshop',
      badge: '10-Day Workshop',
      description: 'A transformative 10-day online parenting workshop to build SUPERB parenting qualities.',
      highlights: [
        'Understand parenting roles',
        'Build SUPERB parenting qualities',
        'Analyze child behavior',
        'Handle parenting challenges',
        'Conducted by expert trainers'
      ],
      accent: '#B45309',
      accentLight: 'rgba(180,83,9,0.08)',
      waMsg: 'I%20want%20to%20know%20more%20about%20SOULFUL%20PARENTING%20workshop'
    },
    {
      id: 'superbstudy',
      emoji: '🔹',
      name: 'SUPERBstudy',
      tagline: 'Study Smarter. Score Higher.',
      badge: 'For Students Age 10+',
      description: 'For students aged 10 and above — learn to study smarter, not harder.',
      highlights: [
        'Mind mapping techniques',
        'Memory improvement',
        'Study smarter strategies',
        'Better grades & confidence',
        'Fun learning methods'
      ],
      accent: '#0369A1',
      accentLight: 'rgba(3,105,161,0.08)',
      waMsg: 'I%20want%20to%20know%20more%20about%20SUPERBstudy%20program'
    },
    {
      id: 'superbcareer',
      emoji: '🔹',
      name: 'SUPERBcareer',
      tagline: '3-Day Career Clarity Workshop',
      badge: '3-Day Workshop',
      description: '3-day career guidance workshop to discover your passion and build a clear career path.',
      highlights: [
        'Discover passion, skills & personality',
        'Scientific career selection',
        'Remove confusion about future',
        'Step-by-step career clarity'
      ],
      accent: '#BE185D',
      accentLight: 'rgba(190,24,93,0.08)',
      waMsg: 'I%20want%20to%20know%20more%20about%20SUPERBcareer%20workshop'
    }
  ];

  const programCards = programs.map((p, i) => `
    <article class="online-program-card animate-on-scroll" id="${p.id}" style="transition-delay: ${(i % 3) * 0.1}s;">
      <div class="opc-header" style="border-left: 4px solid ${p.accent}; padding-left: 1.25rem;">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
          <div>
            <h3 class="opc-title" style="color: ${p.accent};">${p.name}</h3>
            <p class="opc-tagline">${p.tagline}</p>
          </div>
          ${p.badge ? `<span class="opc-badge" style="background: ${p.accentLight}; color: ${p.accent}; border: 1px solid ${p.accent}33;">${p.badge}</span>` : ''}
        </div>
        <p class="opc-desc">${p.description}</p>
      </div>
      <div class="opc-body">
        <p class="opc-highlights-label">Key Highlights:</p>
        <ul class="opc-highlights">
          ${p.highlights.map(h => `
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${p.accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              ${h}
            </li>
          `).join('')}
        </ul>
        <a href="${waUrl}${p.waMsg}" target="_blank" rel="noopener noreferrer" class="opc-cta" id="online-${p.id}-cta" style="background: ${p.accent};">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" style="flex-shrink:0;"><path d="M12.031 0C5.385 0 0 5.385 0 12.03c0 2.122.553 4.195 1.6 6.012L.156 24l6.115-1.603a11.95 11.95 0 0 0 5.76 1.48h.004c6.645 0 12.03-5.384 12.03-12.03C24 5.385 18.614 0 12.03 0zm5.485 16.54c-.302.15-.552.4-.853.55-.302.15-.477-.15-.327-.4.15-.25.477-1.4.477-2.752-.477-1.352-2.77-2.577-3.905-2.753-1.002-.152-1.774-.087-3.827.8-3.012 1.3-5.127 4.328-5.127 4.528-.15.2-.677 1.628-.926 2.228-.076.15-.126.324-.025.525.1.2.151.324.302.5.15.175.316.39.452.525.15.15.308.313.133.613-.175.3-.782 1.29-1.676 2.091-1.152 1.03-2.125 1.35-2.427 1.5-.301.15-.477.125-.652-.075-.175-.2-.751-.878-.952-1.178-.2-.3-.4-.25-.676-.15-.275.1-1.755.828-2.057.978-.301.15-.703.3-.853.55.15.25.15 1.4-.327 2.752-.477 1.353-2.77 2.577-3.905 2.753z"/></svg>
          Enquire Now
        </a>
      </div>
    </article>
  `).join('');

  return `
    <!-- Page Hero Banner -->
    <div class="page-hero-banner">
      <div class="container animate-on-scroll">
        <span class="subtitle" style="color: var(--c-brand-accent);">DIGITAL ACADEMY</span>
        <h1 style="color: white; margin-bottom: 1rem;">ONLINE TRAINING PROGRAMS BY <span style="color: var(--c-red);">SUPERBHUMANS</span></h1>
        <p style="color: rgba(255,255,255,0.78); max-width: 680px; margin: 0 auto; font-size: 1.1rem; line-height: 1.7;">Transformative online programs designed to unlock potential, build skills, and shape future leaders — accessible from anywhere in the world.</p>
      </div>
    </div>

    <!-- Programs Section -->
    <section class="section-pad" style="background: var(--c-bg-light);">
      <div class="container">
        <div class="section-head animate-on-scroll">
          <span class="subtitle">Our Programs</span>
          <h2>Choose Your Path to Growth</h2>
          <p style="color: var(--c-grey-text); font-size: 1rem; margin-top: 0.75rem; max-width: 600px; margin-left: auto; margin-right: auto;">Each program is expertly crafted with live sessions, activities, and proven methodologies — fully online, fully transformational.</p>
        </div>

        <div class="online-programs-grid">
          ${programCards}
        </div>
      </div>
    </section>

    <!-- Why Online Section -->
    <section class="section-pad" style="background: var(--c-white);">
      <div class="container">
        <div class="split-section">
          <div class="split-content animate-from-left">
            <span class="subtitle">Why Online?</span>
            <h2>Learn From Anywhere, Grow Everywhere</h2>
            <p style="font-size: 1.05rem; line-height: 1.75; margin-bottom: 1.5rem; color: var(--c-grey-text);">SUPERBHUMANS brings its globally recognised experiential coaching methodologies to the online space — interactive, engaging, and results-driven.</p>
            <ul class="check-list">
              <li>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                Live Interactive Sessions
              </li>
              <li>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                Expert Certified Trainers
              </li>
              <li>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                Scientifically Backed Methods
              </li>
              <li>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                Certifications Available
              </li>
            </ul>
          </div>
          <div class="split-image split-visual animate-from-right">
            <div style="width: 100%; background: var(--gradient-superman); border-radius: var(--radius-lg); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; padding: 2.5rem; box-shadow: var(--shadow-lg);">
              <svg viewBox="0 0 24 24" width="72" height="72" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <p style="color: rgba(255,255,255,0.9); font-size: 1.1rem; font-weight: 700; text-align: center; margin: 0; letter-spacing: 0.02em;">LIVE &amp; INTERACTIVE<br>ONLINE SESSIONS</p>
              <div style="display: flex; gap: 0.65rem; flex-wrap: wrap; justify-content: center;">
                <span style="background: rgba(255,255,255,0.15); color: white; padding: 0.4rem 1rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600; border: 1px solid rgba(255,255,255,0.25);">Brain Training</span>
                <span style="background: rgba(255,255,255,0.15); color: white; padding: 0.4rem 1rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600; border: 1px solid rgba(255,255,255,0.25);">Communication</span>
                <span style="background: rgba(255,255,255,0.15); color: white; padding: 0.4rem 1rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600; border: 1px solid rgba(255,255,255,0.25);">Career Clarity</span>
                <span style="background: rgba(255,255,255,0.15); color: white; padding: 0.4rem 1rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600; border: 1px solid rgba(255,255,255,0.25);">Parenting</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom CTA -->
    <section class="section-pad" style="text-align: center; background: linear-gradient(160deg, var(--c-dark-bg), #1a0a2e);">
      <div class="container animate-on-scroll" style="position: relative; z-index: 1;">
        <span class="subtitle" style="color: var(--c-brand-accent);">Limited Seats Per Batch</span>
        <h2 style="color: var(--c-white); margin-bottom: 1rem;">Ready to Transform Online?</h2>
        <p style="font-size: 1.1rem; color: var(--c-grey-light); max-width: 600px; margin: 0 auto 2rem;">Don't let geography limit your growth. Talk to our team to find the right program and join the next upcoming batch.</p>
        <a href="${waUrl}I%20want%20to%20know%20about%20SUPERBHUMANS%20Online%20Training%20Programs" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="online-final-cta" style="padding: 1.2rem 3rem; font-size: 1.1rem;">Enquire About Programs &rarr;</a>
      </div>
    </section>
  `;
}
