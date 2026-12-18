// Which top-of-page experience to use.
//   'toolbar'    (default)  design-system hero → dock → Work / Play pill, bare header, overlay menu
//   'intro-card'            the original floating intro card that collapses into a pill nav (kept in src/legacy/)
// Override at runtime with ?nav=intro-card or ?nav=toolbar, or press "L" to flip between them.
export const NAV_VARIANT = 'toolbar';
export const NAV_VARIANTS = ['toolbar', 'intro-card'];

// Which intro copy to show at the top of the page (see home.heroCopy in content.js).
//   'curious'   (default)  "Ever wonder what could be?"
//   'simplify'             "Simplifying complex multi-product ecosystems."  (saved to come back to)
// Override at runtime with ?copy=simplify or ?copy=curious.
export const HERO_COPY = 'curious';
export const HERO_COPIES = ['curious', 'simplify'];

// One Key loader: true loops it (hold the finished mark, collapse it into the center, replay); false plays once and rests on the mark.
export const LOADER_LOOP = true;

export const links = {
  email: 'mailto:hello@jeffbrucia.com',
  resume: '#',     // TODO: link to your resume PDF
  linkedin: '#',   // TODO: your LinkedIn URL
};
