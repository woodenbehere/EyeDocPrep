/* The PDF writer: makes a real PDF file on the phone, with no library and no connection */
/* A PDF is numbered objects (fonts, pages, the drawing commands for each page), then a table saying at which byte each
   object starts. This writes just what the reports need: text in two fonts, lines and filled boxes, on US Letter.
   PDF measures up from the bottom of the page; everything here measures down from the top, and flips it at the end. */
const PAGE_W = 612,
  PAGE_H = 792;
/* characters 128 to 159 of the Windows alphabet the PDF fonts use */
const WIN_EXTRA = '€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008dŽ\u008f\u0090‘’“”•–—˜™š›œ\u009džŸ';
/* text as Windows character codes; letters the fonts lack lose their accent, or become "?" */
function winCodes(text) {
  const out = [];
  for (const ch of String(text).replace(/\s/g, ' ')) {
    const c = ch.codePointAt(0),
      x = WIN_EXTRA.indexOf(ch);
    if ((c >= 32 && c < 127) || (c >= 160 && c < 256)) out.push(c);
    else if (x >= 0) out.push(128 + x);
    else {
      const plain = ch.normalize('NFD').charCodeAt(0);
      out.push(plain >= 32 && plain < 127 ? plain : 63);
    }
  }
  return out;
}
const textWidth = (text, size, bold) =>
  (winCodes(text).reduce((n, c) => n + PDF_WIDTHS[bold ? 'F2' : 'F1'][c - 32], 0) * size) / 1000;
/* breaks text into lines no wider than `width`; a word too long for a line is cut */
function wrapText(text, width, size, bold) {
  const lines = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (let word of para.split(/\s+/)) {
      if (textWidth(line ? line + ' ' + word : word, size, bold) <= width) {
        line = line ? line + ' ' + word : word;
        continue;
      }
      if (line) lines.push(line);
      while (textWidth(word, size, bold) > width) {
        let n = word.length - 1;
        while (n > 1 && textWidth(word.slice(0, n), size, bold) > width) n--;
        lines.push(word.slice(0, n));
        word = word.slice(n);
      }
      line = word;
    }
    lines.push(line);
  }
  return lines;
}
class PDF {
  constructor(title) {
    this.title = title;
    this.pages = [];
    this.addPage();
  }
  addPage() {
    this.pages.push([]);
    this.ops = this.pages[this.pages.length - 1];
  }
  color(hex) {
    return [1, 3, 5].map(i => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)).join(' ');
  }
  /* `y` is the baseline; align 'right' ends the text at x */
  text(x, y, text, { size = 10, bold = false, color = '#111111', align = 'left' } = {}) {
    if (align === 'right') x -= textWidth(text, size, bold);
    if (align === 'center') x -= textWidth(text, size, bold) / 2;
    const hex = winCodes(text)
      .map(c => c.toString(16).padStart(2, '0'))
      .join('');
    this.ops.push(
      `BT /${bold ? 'F2' : 'F1'} ${size} Tf ${this.color(color)} rg ${x.toFixed(2)} ${(PAGE_H - y).toFixed(2)} Td <${hex}> Tj ET`
    );
  }
  line(x1, y1, x2, y2, { width = 0.6, color = '#999999' } = {}) {
    this.ops.push(
      `${this.color(color)} RG ${width} w ${x1} ${(PAGE_H - y1).toFixed(2)} m ${x2} ${(PAGE_H - y2).toFixed(2)} l S`
    );
  }
  box(x, y, w, h, color) {
    this.ops.push(`${this.color(color)} rg ${x.toFixed(2)} ${(PAGE_H - y - h).toFixed(2)} ${w.toFixed(2)} ${h} re f`);
  }
  /* the finished file, as bytes */
  bytes() {
    const n = this.pages.length,
      objs = [];
    const utf16 =
      'FEFF' +
      [...this.title]
        .flatMap(c => c.split(''))
        .map(c => c.charCodeAt(0).toString(16).padStart(4, '0'))
        .join('');
    objs.push('<< /Type /Catalog /Pages 2 0 R /Lang (en-US) >>');
    objs.push(`<< /Type /Pages /Count ${n} /Kids [${this.pages.map((_, i) => `${6 + i * 2} 0 R`).join(' ')}] >>`);
    objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    objs.push(`<< /Title <${utf16}> /Producer (EyeDocPrep) >>`);
    this.pages.forEach((ops, i) => {
      const s = ops.join('\n');
      objs.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${7 + i * 2} 0 R >>`
      );
      objs.push(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`);
    });
    let out = '%PDF-1.4\n';
    const at = objs.map((o, i) => {
      const start = out.length;
      out += `${i + 1} 0 obj\n${o}\nendobj\n`;
      return start;
    });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map(a => String(a).padStart(10, '0') + ' 00000 n \n').join('')}`;
    out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return Uint8Array.from(out, c => c.charCodeAt(0));
  }
}
