/* The eye diagram: a side view of an eye cut in half, drawn as SVG, and the parts to find on it */
/* Every part the student can tap has data-part. Front of the eye is on the left; light comes in from there. */
const EYE_PARTS = {
  cornea: { name: 'Cornea', at: [57, 165], fact: 'Clear front window. It does about two thirds of the focusing.' },
  aqueous: { name: 'Aqueous humor', at: [84, 190], fact: 'Watery fluid between the cornea and the lens.' },
  iris: { name: 'Iris', at: [108, 122], fact: 'The colored muscle ring that sizes the pupil.' },
  pupil: { name: 'Pupil', at: [108, 165], fact: 'The gap in the iris that lets light in.' },
  lens: { name: 'Lens', at: [134, 165], fact: 'Changes shape to focus near and far. Clouds in a cataract.' },
  ciliary: { name: 'Ciliary body', at: [124, 84], fact: 'Makes aqueous humor and works the lens.' },
  vitreous: { name: 'Vitreous humor', at: [225, 215], fact: 'Clear gel that fills the back of the eye.' },
  retina: { name: 'Retina', at: [226, 52], fact: 'The light-sensing layer.' },
  choroid: { name: 'Choroid', at: [226, 44], fact: 'Blood vessels that feed the outer retina.' },
  sclera: { name: 'Sclera', at: [226, 34], fact: 'The tough white coat.' },
  macula: { name: 'Macula', at: [318, 158], fact: 'The center of sharp vision, with the fovea in its middle.' },
  nerve: { name: 'Optic nerve', at: [372, 221], fact: 'Carries the picture to the brain.' },
};
function eyeSVG() {
  return `<svg class="eye" viewBox="20 10 390 310" role="img" aria-label="Side view of the inside of an eye">
  <circle data-part="sclera" class="e-sclera" cx="208" cy="165" r="137"/>
  <circle data-part="choroid" class="e-choroid" cx="208" cy="165" r="126"/>
  <circle data-part="retina" class="e-retina" cx="208" cy="165" r="117"/>
  <circle data-part="vitreous" class="e-vitreous" cx="208" cy="165" r="106"/>
  <path data-part="nerve" class="e-nerve" d="M307 194 L345 198 L402 206 V240 L340 236 L301 217Z"/>
  <path class="e-cut" d="M104 76 L104 254 L40 270 L40 60Z"/>
  <path data-part="aqueous" class="e-aqueous" d="M105 77 C62 104 54 134 54 165 C54 196 62 226 105 253 L128 232 L128 98Z"/>
  <path data-part="cornea" class="e-cornea" d="M106 74 C58 102 48 134 48 165 C48 196 58 228 106 256 L111 246 C70 220 61 194 61 165 C61 136 70 110 111 84Z"/>
  <path data-part="ciliary" class="e-ciliary" d="M106 72 L148 58 C146 76 138 90 126 100 L108 94Z"/>
  <path data-part="ciliary" class="e-ciliary" d="M106 258 L148 272 C146 254 138 240 126 230 L108 236Z"/>
  <path class="e-zonule" d="M128 98 L134 116 M136 90 L139 117 M128 232 L134 214 M136 240 L139 213"/>
  <rect data-part="pupil" class="e-pupil" x="96" y="144" width="22" height="42" rx="3"/>
  <path data-part="iris" class="e-iris" d="M105 92 L117 98 L113 144 L102 144Z"/>
  <path data-part="iris" class="e-iris" d="M105 238 L117 232 L113 186 L102 186Z"/>
  <ellipse data-part="lens" class="e-lens" cx="137" cy="165" rx="19" ry="50"/>
  <ellipse data-part="macula" class="e-macula" cx="318" cy="158" rx="9" ry="18"/>
  <g class="e-light"><path d="M22 150 H48 L137 156 L312 158"/><path d="M22 180 H48 L137 172 L312 158"/></g>
</svg>`;
}
