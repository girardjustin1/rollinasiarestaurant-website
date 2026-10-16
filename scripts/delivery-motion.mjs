// Keep the approved scooter trace intact, including all transparent cutouts.
export function animateDeliverySvg(svg) {
  if (svg.includes('data-mascot-motion="delivery-ride"')) return svg;
  const path = svg.match(/<path\b[^>]*\bd="([^"]+)"[^>]*\/>/);
  const contours = path?.[1].match(/M[^M]+/g);
  if (!path || contours?.length !== 45 || !svg.includes('viewBox="0 0 2048 2048"')) {
    throw new Error('The delivery trace changed. Check the hub and speed-line contours first.');
  }
  const shape = (indices) => indices.map((index) => contours[index].trim()).join(' ');
  const ink = (d) => `<path d="${d}" stroke="none" fill="#C63B16" fill-rule="evenodd"/>`;
  // These are detached positive shapes. The other nested contours stay together
  // in the even-odd body so the original negative spaces remain transparent.
  const detached = [37, 39, 44];
  const body = shape(
    contours.map((_, index) => index).filter((index) => !detached.includes(index)),
  );
  const artwork = [
    '<g id="delivery-rig">',
    `<g id="delivery-body">${ink(body)}</g>`,
    `<g id="delivery-rear-hub">${ink(shape([44]))}</g>`,
    '<g id="delivery-rear-roll" opacity="0"><g id="delivery-rear-mark"><circle cx="709" cy="1606" r="52" fill="none" stroke="#C63B16" stroke-width="12" stroke-linecap="round" stroke-dasharray="18 309"/></g></g>',
    '<g id="delivery-front-roll" opacity="0"><g id="delivery-front-mark"><circle cx="1466" cy="1635" r="61" fill="none" stroke="#C63B16" stroke-width="12" stroke-linecap="round" stroke-dasharray="22 361"/></g></g>',
    '</g>',
    `<g id="delivery-speed-one">${ink(shape([37]))}</g>`,
    `<g id="delivery-speed-two">${ink(shape([39]))}</g>`,
  ].join('\n');
  return svg
    .replace(
      '<svg ',
      '<svg data-mascot-motion="delivery-ride" role="img" tabindex="0" aria-labelledby="delivery-title" aria-describedby="delivery-description" ',
    )
    .replace(
      /<title>[^<]*<\/title>/,
      '<title id="delivery-title">Rollin’ Asia — Good mood on the way</title>\n<desc id="delivery-description">A smiling scooter mascot carrying a noodle delivery. Hover or focus for a short bouncy ride, rolling wheel details, and trailing speed lines. Motion stays off when reduced motion is preferred.</desc>',
    )
    .replace(path[0], artwork)
    .replace('</svg>', `${standaloneMotion}\n</svg>`);
}

const standaloneMotion = `<style>
svg { max-width: 100%; max-height: 100vh; }
#delivery-rig { transform-origin: 1024px 1650px; }
#delivery-rear-hub, #delivery-rear-roll { transform-origin: 709px 1606px; }
#delivery-front-roll { transform-origin: 1466px 1635px; }
@media (prefers-reduced-motion: no-preference) {
  svg:is(:hover, :focus) #delivery-rig { animation: delivery-ride 1800ms ease-in-out both; }
  svg:is(:hover, :focus) #delivery-rear-hub { animation: delivery-hub-spin 1800ms ease-in-out both; }
  svg:is(:hover, :focus) #delivery-rear-roll, svg:is(:hover, :focus) #delivery-front-roll { animation: delivery-wheel-roll 1800ms ease-in-out both; }
  svg:is(:hover, :focus) #delivery-speed-one { animation: delivery-speed-streak 1800ms ease-out both; }
  svg:is(:hover, :focus) #delivery-speed-two { animation: delivery-speed-streak 1800ms 80ms ease-out both; }
}
@keyframes delivery-ride {
  0%, 100% { transform: translate(0, 0) rotate(0); }
  18% { transform: translate(-25px, 8px) rotate(-1deg); }
  40% { transform: translate(65px, -30px) rotate(1.5deg); }
  60% { transform: translate(110px, -12px) rotate(-1deg); }
  82% { transform: translate(35px, -20px) rotate(.5deg); }
}
@keyframes delivery-hub-spin {
  to { transform: rotate(720deg); }
}
@keyframes delivery-wheel-roll {
  0%, 100% { opacity: 0; transform: rotate(0); }
  15% { opacity: .8; }
  85% { opacity: .8; }
  100% { transform: rotate(720deg); }
}
@keyframes delivery-speed-streak {
  0%, 100% { opacity: 1; transform: translateX(0) scaleX(1); }
  28% { opacity: .15; transform: translateX(-70px) scaleX(1.15); }
  30% { opacity: 0; transform: translateX(45px) scaleX(.75); }
  52% { opacity: 1; transform: translateX(-10px) scaleX(1); }
  76% { opacity: .25; transform: translateX(-80px) scaleX(1.2); }
}
</style>`;
