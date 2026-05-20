import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const rows = [...block.children];

  const [eyebrowRow, titleRow, subtitleRow, ctaRow] = rows;

  const eyebrowText = eyebrowRow?.children[0]?.textContent?.trim() || '';

  const rawImage = eyebrowRow?.children[1]?.querySelector('img');
  let optimizedPicture = null;
  if (rawImage) {
    optimizedPicture = createOptimizedPicture(rawImage.src, rawImage.alt || '', true, [
      { media: '(min-width: 1200px)', width: '1900' },
      { media: '(min-width: 768px)', width: '1200' },
      { width: '750' },
    ]);
  }

  const titleEl = titleRow?.children[0]?.querySelector('h1, h2, h3, p');
  const titleHTML = titleEl ? titleEl.outerHTML : `<h1>${titleRow?.children[0]?.textContent?.trim() || 'Nexus Studio'}</h1>`;

  const subtitleText = subtitleRow?.children[0]?.textContent?.trim() || '';

  const ctaLabel = ctaRow?.children[0]?.textContent?.trim() || '';
  const ctaHref = ctaRow?.children[1]?.querySelector('a')?.href
    || ctaRow?.children[0]?.querySelector('a')?.href
    || '#';

  block.innerHTML = '';

  if (optimizedPicture) {
    const bgWrapper = document.createElement('div');
    bgWrapper.className = 'hero-bg';
    bgWrapper.append(optimizedPicture);
    block.append(bgWrapper);
  }

  const overlay = document.createElement('div');
  overlay.className = 'hero-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  block.append(overlay);

  const content = document.createElement('div');
  content.className = 'hero-content';

  if (eyebrowText) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'hero-eyebrow';
    eyebrow.textContent = eyebrowText;
    content.append(eyebrow);
  }

  const titleWrapper = document.createElement('div');
  titleWrapper.className = 'hero-title';
  titleWrapper.innerHTML = titleHTML;
  content.append(titleWrapper);

  if (subtitleText) {
    const subtitle = document.createElement('p');
    subtitle.className = 'hero-subtitle';
    subtitle.textContent = subtitleText;
    content.append(subtitle);
  }

  if (ctaLabel) {
    const cta = document.createElement('a');
    cta.className = 'hero-cta';
    cta.href = ctaHref;
    cta.textContent = ctaLabel;
    cta.setAttribute('aria-label', ctaLabel);
    content.append(cta);
  }

  block.append(content);

  requestAnimationFrame(() => {
    const animatableEls = content.querySelectorAll(
      '.hero-eyebrow, .hero-title, .hero-subtitle, .hero-cta',
    );
    animatableEls.forEach((el, i) => {
      el.style.animationDelay = `${0.15 + i * 0.12}s`;
      el.classList.add('hero-animate-in');
    });
  });
}