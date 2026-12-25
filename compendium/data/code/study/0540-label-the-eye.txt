/* Label the eye: the app names a part, the student taps it on the diagram */
ACTIONS.startEye = () => {
  const s = { parts: shuffle(Object.keys(EYE_PARTS)), i: 0, clean: 0, tries: 0, last: null };
  s.draw = () => {
    if (s.i >= s.parts.length)
      return sessionEnd(
        'Eye labelled',
        `${s.clean} of ${s.parts.length} on the first tap.`,
        '<button class="btn" data-act="startEye">Again</button>'
      );
    const p = EYE_PARTS[s.parts[s.i]];
    const said = !s.last
      ? 'Light comes in from the left.'
      : s.last.right
        ? `<b>Yes, the ${s.last.p.name.toLowerCase()}.</b> ${s.last.p.fact}`
        : `<b>That is the ${s.last.p.name.toLowerCase()}.</b> ${s.tries > 1 ? 'The dot shows where to tap.' : 'Try again.'}`;
    return `${sessionHead('Label the eye', s.i, s.parts.length)}<p class="big">Tap the <b>${p.name.toLowerCase()}</b></p>
    <div class="eyebox" data-act="tapEye">${eyeSVG().replace('</svg>', s.tries > 1 ? `<circle class="e-dot" cx="${p.at[0]}" cy="${p.at[1]}" r="7"/></svg>` : '</svg>')}</div>
    <p role="status" class="said">${said}</p>`;
  };
  startSession(s);
};
ACTIONS.tapEye = (el, e) => {
  const hit = e.target.dataset.part,
    s = studying,
    want = s.parts[s.i];
  if (!hit) return;
  s.tries++;
  const right = hit === want;
  s.last = { right, p: EYE_PARTS[hit] };
  if (right) {
    if (s.tries === 1) s.clean++;
    s.i++;
    s.tries = 0;
    logStudy();
    if (s.i === s.parts.length) state.eyeBest = Math.max(state.eyeBest, s.clean);
    save();
  }
  render();
};
