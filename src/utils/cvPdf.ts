import { jsPDF } from 'jspdf';
import { buildCvModel } from '@/utils/cvData';
import type { Lang } from '@/types';

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 12.5;
const MARGIN_TOP = 10.5;
const MARGIN_BOTTOM = 9.5;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

/** Normalizes non-Latin-1 punctuation while preserving accented French characters. */
export function sanitizePdfText(text: string): string {
  return text
    .replace(/[’‘]/g, "'")
    .replace(/[“”«»]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/→/g, '->')
    .replace(/œ/g, 'oe')
    .replace(/Œ/g, 'OE')
    .replace(/…/g, '...')
    .replace(/·/g, '|')
    .replace(/ +/g, ' ');
}

interface LinkSegment {
  label: string;
  url?: string;
}

/** Builds an authentic 1-column A4 LaTeX-style ATS PDF directly from portfolio data. */
export function buildCvPdfDoc(lang: Lang): jsPDF {
  const cv = buildCvModel(lang);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  let y = MARGIN_TOP;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > PAGE_H - MARGIN_BOTTOM) {
      doc.addPage();
      y = MARGIN_TOP;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(8);
    y += 1.6;
    doc.setFont('times', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 17, 17);
    doc.text(sanitizePdfText(title).toUpperCase(), MARGIN_X, y);
    y += 1.2;
    doc.setDrawColor(17, 17, 17);
    doc.setLineWidth(0.28);
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 3.5;
  };

  const drawCenteredLinkRow = (segments: LinkSegment[], fontSize = 8.4) => {
    doc.setFont('times', 'normal');
    doc.setFontSize(fontSize);
    const sep = '  |  ';
    const sepWidth = doc.getTextWidth(sep);

    const measured = segments.map((seg) => {
      const cleanLabel = sanitizePdfText(seg.label);
      return { ...seg, cleanLabel, width: doc.getTextWidth(cleanLabel) };
    });

    const totalWidth =
      measured.reduce((acc, s) => acc + s.width, 0) + sepWidth * Math.max(0, measured.length - 1);
    let cursorX = (PAGE_W - totalWidth) / 2;

    measured.forEach((seg, idx) => {
      doc.setTextColor(seg.url ? 22 : 45, seg.url ? 52 : 45, seg.url ? 96 : 45);
      doc.text(seg.cleanLabel, cursorX, y);
      if (seg.url) {
        doc.setDrawColor(22, 52, 96);
        doc.setLineWidth(0.14);
        doc.line(cursorX, y + 0.5, cursorX + seg.width, y + 0.5);
        doc.link(cursorX, y - 3, seg.width, 3.8, { url: seg.url });
      }
      cursorX += seg.width;

      if (idx < measured.length - 1) {
        doc.setTextColor(130, 130, 130);
        doc.text(sep, cursorX, y);
        cursorX += sepWidth;
      }
    });
    y += 4.2;
  };

  // Header
  doc.setFont('times', 'bold');
  doc.setFontSize(17.5);
  doc.setTextColor(17, 17, 17);
  doc.text(sanitizePdfText(cv.name).toUpperCase(), PAGE_W / 2, y, { align: 'center' });
  y += 4.5;

  doc.setFont('times', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(45, 45, 45);
  doc.text(sanitizePdfText(`${cv.role}  |  ${cv.location}`), PAGE_W / 2, y, { align: 'center' });
  y += 3.9;

  const github = cv.socials.find((s) => s.name === 'GitHub');
  const linkedin = cv.socials.find((s) => s.name === 'LinkedIn');
  const headerSegments: LinkSegment[] = [
    { label: cv.email, url: `mailto:${cv.email}` },
    { label: cv.phone },
    ...(github ? [{ label: 'GitHub', url: github.url }] : []),
    ...(linkedin ? [{ label: 'LinkedIn', url: linkedin.url }] : []),
    { label: cv.headings.credlyLabel, url: cv.credlyUrl },
    { label: cv.headings.portfolioLabel, url: cv.portfolioUrl },
  ];
  drawCenteredLinkRow(headerSegments);

  // 1. Summary / Profil
  drawSectionHeading(cv.headings.summary);
  doc.setFont('times', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(25, 25, 25);
  const summaryLines = doc.splitTextToSize(sanitizePdfText(cv.summary), CONTENT_W) as string[];
  ensureSpace(summaryLines.length * 3.4);
  doc.text(summaryLines, MARGIN_X, y);
  y += summaryLines.length * 3.35 + 1.2;

  // 2. Experience
  drawSectionHeading(cv.headings.experience);
  cv.work.forEach((job, jobIdx) => {
    ensureSpace(12);
    doc.setFont('times', 'bold');
    doc.setFontSize(9.0);
    doc.setTextColor(17, 17, 17);
    doc.text(sanitizePdfText(`${job.role} — ${job.company}`), MARGIN_X, y);

    doc.setFont('times', 'italic');
    doc.setFontSize(8.4);
    doc.setTextColor(65, 65, 65);
    doc.text(sanitizePdfText(job.period), PAGE_W - MARGIN_X, y, { align: 'right' });
    y += 3.5;

    doc.setFont('times', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(25, 25, 25);

    job.description.forEach((bullet) => {
      const wrapped = doc.splitTextToSize(sanitizePdfText(bullet), CONTENT_W - 4.2) as string[];
      ensureSpace(wrapped.length * 3.25);
      doc.text('•', MARGIN_X + 1.1, y);
      doc.text(wrapped, MARGIN_X + 4.2, y);
      y += wrapped.length * 3.2;
    });

    if (jobIdx < cv.work.length - 1) y += 1.4;
  });

  // 3. Selected Projects
  drawSectionHeading(cv.headings.projects);
  cv.projects.forEach((proj, idx) => {
    ensureSpace(9);
    doc.setFont('times', 'bold');
    doc.setFontSize(8.7);
    doc.setTextColor(17, 17, 17);
    const titleStr = sanitizePdfText(proj.title);
    doc.text(titleStr, MARGIN_X, y);

    const titleW = doc.getTextWidth(titleStr);
    const tagText = sanitizePdfText(`  |  ${proj.tags.join(', ')}`);
    doc.setFont('times', 'italic');
    doc.setFontSize(8.1);
    doc.setTextColor(65, 65, 65);
    const impactStr = proj.impact ? sanitizePdfText(proj.impact) : '';
    const impactW = impactStr ? doc.getTextWidth(impactStr) + 4 : 0;
    const availTagW = CONTENT_W - titleW - impactW;
    if (availTagW > 18) {
      const clippedTags = (doc.splitTextToSize(tagText, availTagW) as string[])[0] ?? '';
      doc.text(clippedTags, MARGIN_X + titleW, y);
    }
    if (impactStr) {
      doc.setFont('times', 'bold');
      doc.setTextColor(17, 17, 17);
      doc.text(impactStr, PAGE_W - MARGIN_X, y, { align: 'right' });
    }
    y += 3.35;

    doc.setFont('times', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(30, 30, 30);
    const descLines = doc.splitTextToSize(sanitizePdfText(proj.summary), CONTENT_W - 4.2) as string[];
    ensureSpace(descLines.length * 3.15);
    doc.text('•', MARGIN_X + 1.1, y);
    doc.text(descLines, MARGIN_X + 4.2, y);
    y += descLines.length * 3.15 + (idx < cv.projects.length - 1 ? 1.0 : 0.4);
  });

  // 4. Certifications & Languages (2-column clickable layout)
  drawSectionHeading(`${cv.headings.certifications} & ${cv.headings.languages}`);
  const colGap = 5;
  const colW = (CONTENT_W - colGap) / 2;
  const half = Math.ceil(cv.certifications.length / 2);
  const startY = y;
  let maxCertY = startY;

  for (let row = 0; row < half; row++) {
    ensureSpace(4);
    const pair = [cv.certifications[row], cv.certifications[row + half]];
    pair.forEach((cert, colIdx) => {
      if (!cert) return;
      const colX = MARGIN_X + colIdx * (colW + colGap);
      doc.setFont('times', 'bold');
      doc.setFontSize(7.9);
      doc.setTextColor(cert.credentialUrl ? 22 : 17, cert.credentialUrl ? 52 : 17, cert.credentialUrl ? 96 : 17);
      const lineText = sanitizePdfText(`- ${cert.name} (${cert.date})`);
      const fitted = (doc.splitTextToSize(lineText, colW) as string[])[0] ?? lineText;
      doc.text(fitted, colX, y);
      if (cert.credentialUrl) {
        const w = Math.min(colW, doc.getTextWidth(fitted));
        doc.link(colX, y - 2.6, w, 3.2, { url: cert.credentialUrl });
      }
    });
    y += 3.35;
    maxCertY = y;
  }
  y = maxCertY + 0.6;

  doc.setFont('times', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(17, 17, 17);
  const langPrefix = sanitizePdfText(`${cv.headings.languages} : `);
  doc.text(langPrefix, MARGIN_X, y);
  const prefixW = doc.getTextWidth(langPrefix);
  doc.setFont('times', 'normal');
  doc.setTextColor(30, 30, 30);
  doc.text(
    sanitizePdfText(
      `${cv.languages.frenchLabel} (${cv.languages.frenchLevel})  |  ${cv.languages.englishLabel} (${cv.languages.englishLevel})`,
    ),
    MARGIN_X + prefixW,
    y,
  );
  y += 3.6;

  // 5. Technical Skills
  drawSectionHeading(cv.headings.skills);
  cv.skills.forEach((cat) => {
    const label = sanitizePdfText(`${cat.title} : `);
    const items = sanitizePdfText(cat.skills.join(', '));
    doc.setFont('times', 'bold');
    doc.setFontSize(8.1);
    const labelW = doc.getTextWidth(label);

    doc.setFont('times', 'normal');
    const firstLineMax = CONTENT_W - labelW;
    const itemLines = doc.splitTextToSize(items, firstLineMax) as string[];
    ensureSpace(itemLines.length * 3.15);

    doc.setFont('times', 'bold');
    doc.setTextColor(17, 17, 17);
    doc.text(label, MARGIN_X, y);

    doc.setFont('times', 'normal');
    doc.setTextColor(30, 30, 30);
    doc.text(itemLines[0] ?? '', MARGIN_X + labelW, y);
    for (let i = 1; i < itemLines.length; i++) {
      y += 3.15;
      doc.text(itemLines[i], MARGIN_X + labelW, y);
    }
    y += 3.25;
  });

  // 6. Education
  drawSectionHeading(cv.headings.education);
  cv.education.forEach((edu, idx) => {
    ensureSpace(4);
    doc.setFont('times', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(17, 17, 17);
    const degreeStr = sanitizePdfText(edu.degree);
    doc.text(degreeStr, MARGIN_X, y);

    const degreeW = doc.getTextWidth(degreeStr);
    doc.setFont('times', 'italic');
    doc.setFontSize(8.2);
    doc.setTextColor(55, 55, 55);
    doc.text(sanitizePdfText(` - ${edu.school}`), MARGIN_X + degreeW, y);
    doc.text(sanitizePdfText(edu.period), PAGE_W - MARGIN_X, y, { align: 'right' });
    y += idx < cv.education.length - 1 ? 3.5 : 2.5;
  });

  return doc;
}

/** Generates and downloads the dynamic 1-page ATS PDF CV in the chosen language. */
export function downloadCvPdf(lang: Lang): void {
  const cv = buildCvModel(lang);
  const doc = buildCvPdfDoc(lang);
  doc.save(`${cv.filenameBase}.pdf`);
}
