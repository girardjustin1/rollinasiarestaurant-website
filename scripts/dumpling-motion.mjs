// Add motion hooks to the approved trace without changing its contours.
// Run after tracing so assets:vectorize also preserves the animation.
export function animateDumplingSvg(svg) {
  if (svg.includes('data-mascot-motion="dumpling-hug"')) return svg;
  const path = svg.match(/<path\b[^>]*\bd="([^"]+)"[^>]*\/>/);
  const contours = path?.[1].match(/M[^M]+/g);
  if (!path || contours?.length !== 57 || !svg.includes('viewBox="0 0 2048 2048"')) {
    throw new Error(
      'The dumpling trace changed. Check its heart and steam contours before animating.',
    );
  }
  const shape = (indices) => indices.map((index) => contours[index].trim()).join(' ');
  const ink = (d) => `<path d="${d}" stroke="none" fill="#C63B16" fill-rule="evenodd"/>`;
  // These three detached, positive contours are the heart and the two wisps.
  // All nested cutouts remain together in the body’s original even-odd path.
  const detached = [2, 8, 12];
  const body = shape(
    contours.map((_, index) => index).filter((index) => !detached.includes(index)),
  );
  const heart = shape([2]);
  const artwork = [
    `<g id="dumpling-body">${ink(body)}</g>`,
    `<g id="dumpling-heart">${ink(heart)}</g>`,
    `<g id="dumpling-steam-one">${ink(shape([8]))}</g>`,
    `<g id="dumpling-steam-two">${ink(shape([12]))}</g>`,
    `<g id="dumpling-heart-left" opacity="0"><g transform="translate(-510 500) scale(.55)">${ink(heart)}</g></g>`,
    `<g id="dumpling-heart-right" opacity="0"><g transform="translate(710 -50) scale(.6)">${ink(heart)}</g></g>`,
    '<text id="dumpling-caption" x="1024" y="1960" text-anchor="middle" font-family="Arial, sans-serif" font-size="65" fill="#C63B16" opacity="0">Sorry, these dumplings are taken.</text>',
  ].join('\n');
  return svg
    .replace(
      '<svg ',
      '<svg data-mascot-motion="dumpling-hug" role="img" tabindex="0" aria-labelledby="dumpling-title" aria-describedby="dumpling-description" ',
    )
    .replace(
      /<title>[^<]*<\/title>/,
      '<title id="dumpling-title">Rollin’ Asia — Dumpling love</title>\n<desc id="dumpling-description">Hover or focus for a happy dumpling hug, floating hearts, and dancing steam. Sorry, these dumplings are taken.</desc>',
    )
    .replace(path[0], artwork)
    .replace('</svg>', `${standaloneMotion}\n</svg>`);
}

const standaloneMotion = `<style>
svg { max-width: 100%; max-height: 100vh; }
#dumpling-body { transform-origin: 1024px 1750px; }
#dumpling-heart { transform-box: fill-box; transform-origin: center; }
#dumpling-steam-one, #dumpling-steam-two { transform-box: fill-box; transform-origin: center bottom; }
svg:is(:hover, :focus) #dumpling-caption { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  svg:is(:hover, :focus) #dumpling-body { animation: dumpling-hug 1500ms ease-in-out both; }
  svg:is(:hover, :focus) #dumpling-heart { animation: dumpling-heartbeat 1500ms ease-in-out both; }
  svg:is(:hover, :focus) #dumpling-steam-one { animation: dumpling-steam 1500ms ease-out both; }
  svg:is(:hover, :focus) #dumpling-steam-two { animation: dumpling-steam 1500ms 100ms ease-out both; }
  svg:is(:hover, :focus) #dumpling-heart-left { animation: dumpling-love 1400ms 100ms ease-out both; }
  svg:is(:hover, :focus) #dumpling-heart-right { animation: dumpling-love 1400ms 280ms ease-out both; }
}
@keyframes dumpling-hug {
  0%, 100% { transform: translateY(0) rotate(0) scale(1); }
  18% { transform: translateY(12px) rotate(-3deg) scale(1.025, .97); }
  38% { transform: translateY(-55px) rotate(3deg) scale(.99, 1.02); }
  57% { transform: translateY(5px) rotate(-2deg) scale(1.025, .975); }
  76% { transform: translateY(-20px) rotate(1deg); }
}
@keyframes dumpling-heartbeat {
  0%, 100% { transform: translateY(0) scale(1) rotate(0); }
  24% { transform: translateY(-25px) scale(1.22) rotate(-8deg); }
  44% { transform: translateY(0) scale(.94) rotate(5deg); }
  66% { transform: translateY(-15px) scale(1.12) rotate(-4deg); }
}
@keyframes dumpling-steam {
  0%, 100% { transform: translateY(0) scale(1); opacity: 1; }
  45% { transform: translate(20px, -65px) scale(.92, 1.08); opacity: .35; }
  75% { transform: translate(-10px, -20px) scale(1.05, .98); opacity: .75; }
}
@keyframes dumpling-love {
  0%, 100% { opacity: 0; transform: translateY(15px); }
  24% { opacity: 1; transform: translateY(-10px); }
  72% { opacity: .7; transform: translateY(-110px); }
  100% { transform: translateY(-170px); }
}
</style>`;
