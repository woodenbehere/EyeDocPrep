/* Report layout: headings, paragraphs and tables that flow down the page and onto the next */
const MARGIN = 54,
  RIGHT = PAGE_W - MARGIN,
  BOTTOM = PAGE_H - 64,
  R_GREEN = '#0a6b3c',
  R_RED = '#b32626',
  R_GREY = '#555555';
class Report {
  constructor(title, sub) {
    const p = state.profile;
    this.pdf = new PDF(`${title}: ${p.name || 'Student'}`);
    this.title = title;
    this.y = 58;
    this.pdf.text(MARGIN, this.y, p.name || 'Student', { size: 20, bold: true });
    this.pdf.text(RIGHT, this.y, title, { size: 13, bold: true, color: R_GREEN, align: 'right' });
    this.y += 16;
    const who = [p.school, p.grad ? `High school class of ${p.grad}` : '', p.email, p.phone]
      .filter(Boolean)
      .join('  |  ');
    if (who) this.para(who, { size: 9.5, color: R_GREY, gap: 2 });
    this.para(`${sub ? sub + '  |  ' : ''}Prepared ${fmtDate(today())}`, { size: 9.5, color: R_GREY, gap: 4 });
    /* the green and red bars of an eye chart */
    this.pdf.box(MARGIN, this.y, (RIGHT - MARGIN) / 2, 3, R_GREEN);
    this.pdf.box(PAGE_W / 2, this.y, (RIGHT - MARGIN) / 2, 3, R_RED);
    this.y += 14;
  }
  /* starts a new page unless `h` more points fit on this one */
  room(h) {
    if (this.y + h <= BOTTOM) return false;
    this.pdf.addPage();
    this.y = 54;
    return true;
  }
  /* a heading never sits alone at the foot of a page: `need` is how much must fit with it */
  head(text, need = 70) {
    this.room(need);
    this.y += 19;
    this.pdf.text(MARGIN, this.y, text, { size: 13, bold: true, color: R_GREEN });
    this.y += 6;
  }
  para(text, { size = 10, bold = false, color = '#111111', gap = 5, indent = 0 } = {}) {
    for (const l of wrapText(text, RIGHT - MARGIN - indent, size, bold)) {
      this.room(size * 1.35);
      this.y += size * 1.35;
      this.pdf.text(MARGIN + indent, this.y, l, { size, bold, color });
    }
    this.y += gap;
  }
  /* big numbers side by side: [[value, label], …] */
  numbers(list) {
    this.room(52);
    const w = (RIGHT - MARGIN) / list.length;
    list.forEach(([v, label], i) => {
      this.pdf.text(MARGIN + w * i, this.y + 24, String(v), { size: 19, bold: true });
      this.pdf.text(MARGIN + w * i, this.y + 38, label, { size: 8.5, color: R_GREY });
    });
    this.y += 46;
  }
  /* columns are [heading, share of the width, 'right' for numbers]; long cells wrap, headings repeat on each page */
  table(cols, rows, { size = 9 } = {}) {
    const full = RIGHT - MARGIN,
      total = cols.reduce((n, c) => n + c[1], 0),
      lh = size * 1.3;
    let x = MARGIN;
    const C = cols.map(([name, share, align], i) => {
      const w = (share / total) * full,
        o = { name, x, w: i === cols.length - 1 ? w : w - 8, align };
      x += w;
      return o;
    });
    const put = (c, text, y, opt) =>
      this.pdf.text(c.align ? c.x + c.w : c.x, y, text, { size, align: c.align || 'left', ...opt });
    const heads = () => {
      this.y += lh + 3;
      for (const c of C) put(c, c.name, this.y, { bold: true, color: R_GREY, size: size - 0.5 });
      this.y += 4;
      this.pdf.line(MARGIN, this.y, RIGHT, this.y);
    };
    this.room(lh * 4);
    heads();
    for (const row of rows) {
      const cells = row.map((t, i) => wrapText(t ?? '', C[i].w, size, false)),
        h = Math.max(...cells.map(l => l.length)) * lh + 5;
      if (this.room(h)) heads();
      cells.forEach((lines, i) => lines.forEach((l, k) => put(C[i], l, this.y + lh * (k + 1))));
      this.y += h;
      this.pdf.line(MARGIN, this.y, RIGHT, this.y, { width: 0.3, color: '#cccccc' });
    }
    this.y += 6;
  }
  signature(label) {
    this.room(44);
    this.y += 34;
    this.pdf.line(MARGIN, this.y, MARGIN + 300, this.y, { color: '#111111' });
    this.pdf.line(MARGIN + 330, this.y, RIGHT, this.y, { color: '#111111' });
    this.pdf.text(MARGIN, this.y + 11, label, { size: 8.5, color: R_GREY });
    this.pdf.text(MARGIN + 330, this.y + 11, 'Date', { size: 8.5, color: R_GREY });
    this.y += 14;
  }
  /* puts the footer on every page, now that the number of pages is known */
  finish(note) {
    const n = this.pdf.pages.length;
    this.pdf.pages.forEach((ops, i) => {
      this.pdf.ops = ops;
      this.pdf.line(MARGIN, PAGE_H - 46, RIGHT, PAGE_H - 46, { width: 0.4 });
      this.pdf.text(MARGIN, PAGE_H - 34, note, { size: 8, color: R_GREY });
      this.pdf.text(RIGHT, PAGE_H - 34, `${this.title}, page ${i + 1} of ${n}`, {
        size: 8,
        color: R_GREY,
        align: 'right',
      });
    });
    return this.pdf.bytes();
  }
}
