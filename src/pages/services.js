// src/pages/services.js
export function renderServices() {
  const waUrl = "https://wa.me/919840130430?text=";

  const services = [
    {
      id: 'counselling',
      icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
      number: '01',
      title: 'Personal Counselling',
      tagline: 'Regain Clarity. Reclaim Confidence.',
      description: 'Our 1-on-1 counselling sessions create a completely private, judgment-free space to break through mental blocks, rebuild self-esteem, and chart a clear path forward. Whether you\'re navigating academic pressure, career confusion, or deep personal challenges — our expert counsellors are with you every step.',
      results: ['Overcome fear & anxiety', 'Sharpen focus and motivation', 'Break destructive habits', 'Build lasting self-confidence'],
      cta: 'Book a Session',
      waMsg: 'I%20want%20to%20book%20a%20Counselling%20session',
      gradient: 'linear-gradient(135deg, #0A1F44 0%, #1E3A8A 100%)',
      accentColor: '#E53935'
    },
    {
      id: 'coaching',
      icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
      number: '02',
      title: 'Life Coaching',
      tagline: 'Design the Life You Deserve.',
      description: 'Our life coaching methodology bridges the gap between where you are and where you truly want to be. Through strategic goal-setting, powerful frameworks, and consistent accountability, we help you build daily momentum and a mindset of relentless growth.',
      results: ['Set & achieve bold goals', 'Build a winning daily routine', 'Develop mental toughness', 'Create a clear life vision'],
      cta: 'Start Coaching',
      waMsg: 'I%20want%20to%20start%20Life%20Coaching',
      gradient: 'linear-gradient(135deg, #0E2550 0%, #1E3A8A 100%)',
      accentColor: '#FFCE00'
    },
    {
      id: 'communication',
      icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
      number: '03',
      title: 'Communication Breakthrough',
      tagline: 'Speak Powerfully. Lead Convincingly.',
      description: 'Stage fear stops more careers than lack of skill ever will. Our Communication Breakthrough programme is an intensive, experiential workshop designed to permanently eliminate the fear of public speaking and replace it with magnetic, compelling communication that commands any room.',
      results: ['Eliminate stage fear forever', 'Master body language & voice', 'Present with authority', 'Influence and persuade effectively'],
      cta: 'Join Workshop',
      waMsg: 'I%20want%20to%20join%20Communication%20Breakthrough',
      gradient: 'linear-gradient(135deg, #0A1F44 0%, #1E3A8A 100%)',
      accentColor: '#E53935'
    },
    {
      id: 'leadership',
      icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
      number: '04',
      title: 'Leadership Academy',
      tagline: 'Leadership Academy for SUPERBHUMANS.',
      description: 'We nurture leadership qualities in children through engaging, age-appropriate training. Our program builds emotional intelligence, critical thinking, teamwork, and strong values. Through real-life role plays, activities, and mentorship, children learn to lead with confidence, empathy, and responsibility.',
      results: ['Develops future-ready leaders', 'Builds emotional intelligence', 'Encourages responsibility & discipline', 'Strengthens teamwork & initiative', 'Promotes strong character & values', 'Safe and supportive environment', 'Trusted by parents, loved by children'],
      cta: 'Enroll Now',
      waMsg: 'I%20want%20to%20join%20Leadership%20Academy',
      gradient: 'linear-gradient(135deg, #0E2550 0%, #1E3A8A 100%)',
      accentColor: '#FFCE00'
    }
  ];

  const serviceCards = services.map((s, i) => `
    <section id="${s.id}" class="service-detail-section ${i % 2 === 0 ? '' : 'service-alt'}">
      <div class="container">
        <div class="split-section" style="${i % 2 === 1 ? 'flex-direction: row-reverse;' : ''}">

          <!-- Visual Panel -->
          <div class="split-image service-visual ${i % 2 === 0 ? 'animate-from-left' : 'animate-from-right'}"
               style="background: ${s.gradient}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; padding: 3.5rem 2rem; min-height: 420px; border-radius: var(--radius-xl); position: relative; overflow: hidden;">

            <!-- Background number watermark -->
            <span style="position: absolute; bottom: -20px; right: -10px; font-size: 10rem; font-weight: 900; color: rgba(255,255,255,0.04); line-height: 1; font-family: var(--font-heading); pointer-events: none; user-select: none;">${s.number}</span>

            <!-- Icon circle -->
            <div style="width: 96px; height: 96px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; border: 2px solid rgba(255,255,255,0.2); backdrop-filter: blur(6px); box-shadow: 0 8px 32px rgba(0,0,0,0.2); transition: transform 0.3s ease;">
              ${s.icon}
            </div>

            <!-- Tagline -->
            <div style="text-align: center;">
              <p style="color: ${s.accentColor}; font-weight: 800; text-transform: uppercase; letter-spacing: 2.5px; font-size: 0.72rem; margin-bottom: 0.75rem;">${s.tagline}</p>
              <div style="width: 48px; height: 2.5px; background: ${s.accentColor}; border-radius: 9999px; margin: 0 auto;"></div>
            </div>

            <!-- Result tags -->
            <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; justify-content: center; max-width: 300px;">
              ${s.results.map(r => `
                <span style="background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.9); padding: 0.4rem 1rem; border-radius: 9999px; font-size: 0.78rem; font-weight: 600; border: 1px solid rgba(255,255,255,0.18); backdrop-filter: blur(4px);">${r}</span>
              `).join('')}
            </div>
          </div>

          <!-- Content -->
          <div class="split-content ${i % 2 === 0 ? 'animate-from-right' : 'animate-from-left'}">
            <span style="font-size: 6rem; font-weight: 900; color: rgba(30,58,138,0.06); line-height: 1; display: block; margin-bottom: -1.5rem; font-family: var(--font-heading);">${s.number}</span>
            <span class="subtitle">${s.title}</span>
            <h2>${s.title}</h2>
            <p style="font-size: 1.05rem; line-height: 1.85; color: var(--c-grey-text); margin-bottom: 2rem;">${s.description}</p>

            <ul class="service-results">
              ${s.results.map(r => `
                <li>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--c-red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  ${r}
                </li>
              `).join('')}
            </ul>

            <a href="${waUrl}${s.waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="service-cta-${s.id}" style="margin-top: 0.5rem;">
              ${s.cta} &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  `).join('');

  return `
    <!-- Page Hero Banner -->
    <div class="page-hero-banner" style="padding-bottom: 5rem;">
      <div class="container animate-on-scroll">
        <span class="subtitle" style="color: rgba(255,255,255,0.5); letter-spacing: 3px;">WHAT WE OFFER</span>
        <h1 style="color: white; margin-bottom: 1rem;"><span style="color: var(--c-red);">Services</span></h1>
        <p style="color: rgba(255,255,255,0.72); max-width: 600px; margin: 0 auto 2rem; font-size: 1.1rem; line-height: 1.8;">Four powerful programmes designed to unlock your full potential — from personal breakthroughs to elite leadership skills.</p>

        <!-- Service Quick Nav Pills -->
        <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; margin-top: 1.5rem;">
          ${services.map(s => `
            <a href="#${s.id}" style="background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.88); padding: 0.5rem 1.35rem; border-radius: 9999px; font-size: 0.84rem; font-weight: 600; border: 1px solid rgba(255,255,255,0.2); transition: all 0.25s ease; text-decoration: none;" onmouseover="this.style.background='var(--c-red)';this.style.borderColor='var(--c-red)';" onmouseout="this.style.background='rgba(255,255,255,0.1)';this.style.borderColor='rgba(255,255,255,0.2)';">${s.title}</a>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Services Detail Sections -->
    ${serviceCards}

    <!-- Bottom CTA Strip -->
    <section style="background: var(--gradient-primary); padding: 5rem 0; text-align: center; position: relative; overflow: hidden;">
      <div style="position: absolute; top: -120px; left: 50%; transform: translateX(-50%); width: 700px; height: 700px; background: rgba(255,255,255,0.02); border-radius: 50%; pointer-events: none;"></div>
      <div style="position: absolute; bottom: -60px; right: -60px; width: 300px; height: 300px; background: rgba(229,57,53,0.07); border-radius: 50%; pointer-events: none;"></div>
      <div class="container animate-scale-in" style="position: relative; z-index: 1;">
        <span style="color: rgba(255,255,255,0.45); font-weight: 700; text-transform: uppercase; letter-spacing: 3px; font-size: 0.76rem; display: block; margin-bottom: 1rem;">Still Deciding?</span>
        <h2 style="color: white; font-size: clamp(1.75rem, 4vw, 2.75rem); margin-bottom: 1rem;">Talk to Our Team — It's Free</h2>
        <p style="color: rgba(255,255,255,0.65); font-size: 1.05rem; max-width: 520px; margin: 0 auto 2.5rem; line-height: 1.75;">Not sure which service is right for you? Our coaches will guide you to the perfect fit with a complimentary discovery call.</p>
        <a href="${waUrl}I%20need%20help%20choosing%20the%20right%20service%20for%20me" target="_blank" rel="noopener noreferrer" class="btn" id="services-final-cta" style="background: white; color: var(--c-navy-blue); font-weight: 800; padding: 1.1rem 3rem; font-size: 1rem; box-shadow: 0 8px 28px rgba(0,0,0,0.2); border-radius: var(--radius-pill);">Get Free Guidance</a>
      </div>
    </section>
  `;
}
