// src/pages/programmes.js
export function renderProgrammes() {
  const waSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="vertical-align: middle; margin-right: 6px; margin-bottom: 2px; flex-shrink: 0;"><path d="M12.031 0C5.385 0 0 5.385 0 12.03c0 2.122.553 4.195 1.6 6.012L.156 24l6.115-1.603a11.95 11.95 0 0 0 5.76 1.48h.004c6.645 0 12.03-5.384 12.03-12.03C24 5.385 18.614 0 12.03 0zm0 21.84h-.002a9.92 9.92 0 0 1-5.07-1.385l-.364-.216-3.771.99.1-3.68-.236-.376A9.912 9.912 0 0 1 2.038 12.03c0-5.516 4.49-10.005 10.005-10.005 5.514 0 10.004 4.489 10.004 10.005 0 5.515-4.49 10.005-10.004 10.005zm5.485-7.502c-.302-.15-1.782-.878-2.057-.978-.276-.1-.476-.15-.676.15-.201.3-.777.978-.952 1.178-.175.2-.351.225-.652.075-.302-.15-1.275-.47-2.427-1.5-.895-.801-1.5-1.79-1.676-2.091-.176-.3-.018-.463.133-.613.135-.135.302-.35.452-.525.151-.176.201-.3.302-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.628-.926-2.228-.243-.585-.49-.505-.676-.515-.175-.008-.376-.01-.577-.01-.2 0-.527.076-.802.376-.276.3-1.053 1.026-1.053 2.502 0 1.477 1.078 2.905 1.228 3.105.15.2 2.115 3.228 5.127 4.528 2.053.887 2.825.952 3.827.8 1.134-.176 3.428-1.4 3.905-2.753.477-1.352.477-2.502.327-2.752-.15-.25-.552-.4-.853-.55z"></path></svg>`;

  return `
    <!-- Page Hero Banner -->
    <div class="page-hero-banner">
      <div class="container animate-on-scroll">
        <span class="subtitle" style="color: var(--c-brand-accent);">TRAINING CATALOG</span>
        <h1 style="color: white; margin-bottom: 1rem;">Our Training <span class="text-gradient">Programmes</span></h1>
        <p style="color: var(--c-grey-light); max-width: 700px; margin: 0 auto; font-size: 1.125rem; line-height: 1.7;">Explore our comprehensive, experiential training courses tailored for students, teachers, and corporate professionals.</p>
      </div>
    </div>

    <!-- Programmes Grid -->
    <section class="section-pad" style="background: var(--c-bg-light);">
      <div class="container">
        <div class="section-head animate-on-scroll">
          <span class="subtitle">All Programmes</span>
          <h2>Choose Your Path to Excellence</h2>
        </div>
        <div class="grid-3">

          <!-- Children & Youth -->
          <div class="card animate-on-scroll" style="display: flex; flex-direction: column;">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3>Children and Youth</h3>
            <p style="flex-grow: 1;">Our dedicated program for Children and Youth focuses on building the foundational habits of success. We utilize interactive methodologies to unlock their true potential early on.</p>
            <a href="https://wa.me/919952819809?text=I%20want%20to%20find%20out%20more%20about%20Children%20and%20Youth%20Programmes" target="_blank" class="btn btn-primary btn-small" style="align-self: flex-start; margin-top: 1.25rem;">${waSvg}Find Out More</a>
          </div>

          <!-- School Training -->
          <div class="card animate-on-scroll" style="transition-delay: 0.1s; display: flex; flex-direction: column;">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </div>
            <h3>School Training</h3>
            <p style="flex-grow: 1;">A specialized school training programme designed to integrate life and study skills seamlessly into the academic environment, preparing students for ultimate success.</p>
            <a href="https://wa.me/919952819809?text=I%20want%20to%20find%20out%20more%20about%20School%20Training" target="_blank" class="btn btn-primary btn-small" style="align-self: flex-start; margin-top: 1.25rem;">${waSvg}Find Out More</a>
          </div>

          <!-- Train the Trainer -->
          <div class="card animate-on-scroll" style="transition-delay: 0.2s; display: flex; flex-direction: column;">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </div>
            <h3>Train The Trainer</h3>
            <p style="flex-grow: 1;">Do you want to be a professional trainer? Our comprehensive in-depth program equips you with all the experiential tools needed to lead and inspire others effectively.</p>
            <a href="https://wa.me/919952819809?text=I%20want%20to%20find%20out%20more%20about%20Train%20The%20Trainer" target="_blank" class="btn btn-primary btn-small" style="align-self: flex-start; margin-top: 1.25rem;">${waSvg}Find Out More</a>
          </div>

          <!-- College -->
          <div class="card animate-on-scroll" style="display: flex; flex-direction: column;">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </div>
            <h3>College Students</h3>
            <p style="flex-grow: 1;">A high-impact training programme tailored specifically for college students. Acquire the critical presentation, confidence, and interview skills needed to succeed now and in the future.</p>
            <a href="https://wa.me/919952819809?text=I%20want%20to%20find%20out%20more%20about%20College%20Students%20Programmes" target="_blank" class="btn btn-primary btn-small" style="align-self: flex-start; margin-top: 1.25rem;">${waSvg}Find Out More</a>
          </div>

          <!-- Teachers Training -->
          <div class="card animate-on-scroll" style="transition-delay: 0.1s; display: flex; flex-direction: column;">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            </div>
            <h3>Teachers To Transformers</h3>
            <p style="flex-grow: 1;">'Teachers to Transformers' is a revolutionary program aimed at elevating standard teachers into true transformers. Learn Whole Brain Teaching methods to deeply engage every classroom.</p>
            <a href="https://wa.me/919952819809?text=I%20want%20to%20find%20out%20more%20about%20Teachers%20To%20Transformers" target="_blank" class="btn btn-primary btn-small" style="align-self: flex-start; margin-top: 1.25rem;">${waSvg}Find Out More</a>
          </div>

          <!-- Corporate -->
          <div class="card animate-on-scroll" style="transition-delay: 0.2s; display: flex; flex-direction: column;">
            <div class="card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            </div>
            <h3>Corporate</h3>
            <p style="flex-grow: 1;">Our dynamic Corporate Programme ensures work environments become significantly more productive through team building, communication, and work-life management strategies.</p>
            <a href="https://wa.me/919952819809?text=I%20want%20to%20find%20out%20more%20about%20Corporate%20Programmes" target="_blank" class="btn btn-primary btn-small" style="align-self: flex-start; margin-top: 1.25rem;">${waSvg}Find Out More</a>
          </div>

        </div>
      </div>
    </section>

    <!-- Bottom CTA -->
    <section class="section-pad" style="background: var(--gradient-superman); text-align: center; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.1);"></div>
      <div style="position: absolute; top: -60px; right: -60px; width: 280px; height: 280px; background: rgba(255,255,255,0.06); border-radius: 50%; pointer-events: none;"></div>
      <div class="container animate-on-scroll" style="position: relative; z-index: 1;">
        <h2 style="color: white; font-size: clamp(1.75rem, 4vw, 2.8rem); margin-bottom: 1rem;">Ready to Unlock Your Potential?</h2>
        <p style="font-size: 1.1rem; color: rgba(255,255,255,0.88); max-width: 600px; margin: 0 auto 2rem;">Enroll in one of our experiential training programs and forge the path to unprecedented success.</p>
        <a href="https://wa.me/919952819809?text=I%20want%20to%20contact%20SuperbHumans%20now!" target="_blank" class="btn" id="prog-final-cta" style="background: white; color: var(--c-navy-blue); font-weight: 800; padding: 1.1rem 3rem; font-size: 1.05rem; box-shadow: 0 8px 32px rgba(0,0,0,0.2);">${waSvg}Contact Us Now</a>
      </div>
    </section>
  `;
}
