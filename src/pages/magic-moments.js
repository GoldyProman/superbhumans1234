// src/pages/magic-moments.js
export function renderMagicMoments() {
  let imageFiles = {};
  try {
    imageFiles = import.meta.glob('/public/**/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' });
  } catch(e) {}

  let imageUrls = Object.keys(imageFiles)
    .map(key => key.replace('/public', ''))
    .filter(url => !url.toLowerCase().includes('logo') && !url.toLowerCase().includes('favicon'));

  if (imageUrls.length === 0) {
    imageUrls = [
      '/random.png',
      '/random (2).png',
      '/scm(secret of childrens mind).png',
      '/corporate.png',
      '/train the trainer.png',
      '/parents.png'
    ];
  }

  const galleryHtml = imageUrls.map(url => `
    <div class="gallery-item animate-on-scroll" onclick="window.openLightbox('${url}')">
      <img src="${url}" alt="SuperbHumans Magic Moment Event Photo" loading="lazy" />
      <div class="gallery-overlay">
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          <line x1="11" y1="8" x2="11" y2="14"/>
          <line x1="8" y1="11" x2="14" y2="11"/>
        </svg>
      </div>
    </div>
  `).join('');

  const videos = [
    { id: 'y84wlb8Ju_Q', title: 'SuperbHumans Training Session' },
    { id: 'VCJr0Ttyt4g', title: 'Experiential Learning in Action' },
    { id: 'MUjGWljb7hw', title: 'Student Transformation Story' },
    { id: '2H8Ic32BvEQ', title: 'Leadership Workshop Highlights' }
  ];

  const videoHtml = videos.map(v => `
    <div class="video-wrapper animate-on-scroll">
      <iframe
        src="https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1"
        title="${v.title}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        loading="lazy"
      ></iframe>
    </div>
  `).join('');

  return `
    <!-- Page Hero Banner -->
    <div class="page-hero-banner">
      <div class="container animate-on-scroll">
        <span class="subtitle" style="color: rgba(255,255,255,0.5);">GALLERY</span>
        <h1 style="color: white; margin-bottom: 1rem;">Magic <span style="color: var(--c-red);">Moments</span></h1>
        <p style="color: rgba(255,255,255,0.65); max-width: 580px; margin: 0 auto; font-size: 1.1rem; line-height: 1.7;">Witness the incredible transformation and high-energy impact of our public speaking events and experiential training sessions.</p>
      </div>
    </div>

    <!-- Photo Gallery -->
    <section class="section-pad" style="background: var(--c-white);">
      <div class="container">
        <div class="section-head animate-on-scroll">
          <span class="subtitle">Photo Gallery</span>
          <h2>Event Highlights</h2>
        </div>
        <div class="gallery-grid" id="photo-gallery">
          ${galleryHtml}
        </div>
      </div>
    </section>

    <!-- Video Testimonials -->
    <section class="section-pad" style="background: var(--c-bg-light);">
      <div class="container">
        <div class="section-head animate-on-scroll">
          <span class="subtitle">Video Testimonials</span>
          <h2>Transformations on Tape</h2>
        </div>
        <div class="video-grid">
          ${videoHtml}
        </div>
      </div>
    </section>

    <!-- Bottom CTA — Deep blue -->
    <section class="section-pad" style="text-align: center; background: var(--gradient-section);">
      <div class="container animate-on-scroll">
        <h2 style="color: white; margin-bottom: 1rem;">Ready to Create Your Own Magic Moment?</h2>
        <p style="color: rgba(255,255,255,0.65); font-size: 1rem; max-width: 520px; margin: 0 auto 2rem;">Join thousands of students who have experienced our transformational events.</p>
        <a href="https://wa.me/919840130430?text=I%20want%20to%20book%20a%20seat%20for%20the%20next%20event" target="_blank" rel="noopener noreferrer" id="magic-final-cta" class="btn btn-primary" style="padding: 1rem 2.75rem;">Reserve Your Spot</a>
      </div>
    </section>
  `;
}
