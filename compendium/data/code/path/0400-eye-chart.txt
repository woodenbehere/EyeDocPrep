/* The eye chart: every stage of the path as a line of letters, coming into focus as the student gets closer */
/* the stages and steps that belong to the chosen kind of eye doctor */
const forRoute = r => !r || r === state.profile.route;
const myStages = () => STAGES.filter(s => forRoute(s.route));
const mySteps = stage => stage.steps.filter(s => forRoute(s[3] && s[3].route));
const stepsDone = stage => mySteps(stage).filter(s => state.steps[s[0]]).length;

/* how a line looks: letters shrink down the chart, and lines ahead of today blur a little more each */
function chartLine(i, now, count) {
  const size = 50 * Math.pow(14 / 50, i / (count - 1));
  const blur = i <= now ? 0 : Math.min(2.2, 0.45 * (i - now));
  return { size: Math.round(size * 10) / 10, blur: Math.round(blur * 100) / 100 };
}
function eyeChart() {
  const stages = myStages(),
    now = Math.max(
      0,
      stages.findIndex(s => s.id === stageOn(today()))
    );
  return `<ol class="chart" aria-label="Your path">${stages
    .map((s, i) => {
      const L = chartLine(i, now, stages.length),
        done = stepsDone(s),
        all = mySteps(s).length;
      return `<li class="${i === now ? 'now' : ''}"><button data-act="openStage" data-v="${s.id}" aria-label="${s.title}. ${done} of ${all} steps finished.">
      <span class="opto" style="font-size:${L.size}px;${L.blur ? `filter:blur(${L.blur}px)` : ''}">${s.line}</span><span class="n">${done === all ? '✓' : `${done}/${all}`}</span></button></li>`;
    })
    .join('')}</ol>`;
}
