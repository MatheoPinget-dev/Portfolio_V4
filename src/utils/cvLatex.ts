import { buildCvModel } from '@/utils/cvData';
import type { Lang } from '@/types';

/** Escapes special LaTeX characters and common typographic punctuation. */
export function escapeLatex(text: string): string {
  return text
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}')
    .replace(/→/g, '$\\rightarrow$')
    .replace(/—/g, '---')
    .replace(/–/g, '--')
    .replace(/·/g, '\\textperiodcentered{}')
    .replace(/[’‘]/g, "'")
    .replace(/[«»“”]/g, '"')
    .replace(/…/g, '\\ldots{}');
}

/** Sanitizes a URL for placement inside \href{URL}{...} without breaking underscores. */
function escapeLatexUrl(url: string): string {
  return url.replace(/%/g, '\\%').replace(/#/g, '\\#');
}

/** Generates a standalone Jake's Resume-inspired A4 LaTeX document from live portfolio data. */
export function generateCvLatex(lang: Lang): string {
  const cv = buildCvModel(lang);
  const github = cv.socials.find((s) => s.name === 'GitHub');
  const linkedin = cv.socials.find((s) => s.name === 'LinkedIn');

  const contactParts = [
    `\\href{mailto:${escapeLatexUrl(cv.email)}}{${escapeLatex(cv.email)}}`,
    escapeLatex(cv.phone),
    ...(github ? [`\\href{${escapeLatexUrl(github.url)}}{GitHub}`] : []),
    ...(linkedin ? [`\\href{${escapeLatexUrl(linkedin.url)}}{LinkedIn}`] : []),
    `\\href{${escapeLatexUrl(cv.credlyUrl)}}{${escapeLatex(cv.headings.credlyLabel)}}`,
    `\\href{${escapeLatexUrl(cv.portfolioUrl)}}{${escapeLatex(cv.headings.portfolioLabel)}}`,
  ];

  const experienceBlock = cv.work
    .map((job) => {
      const bullets = job.description
        .map((item) => `    \\item ${escapeLatex(item)}`)
        .join('\n');
      return [
        `  \\textbf{${escapeLatex(job.role)}} \\hfill \\textit{${escapeLatex(job.period)}} \\\\`,
        `  \\textit{${escapeLatex(job.company)}}`,
        `  \\begin{itemize}[leftmargin=1.4em, itemsep=1pt, parsep=0pt, topsep=2pt]`,
        bullets,
        `  \\end{itemize}`,
      ].join('\n');
    })
    .join('\n\\vspace{3pt}\n');

  const projectsBlock = cv.projects
    .map((proj) => {
      const impact = proj.impact ? ` \\hfill \\textit{${escapeLatex(proj.impact)}}` : '';
      return [
        `  \\textbf{${escapeLatex(proj.title)}} $|$ \\emph{${escapeLatex(proj.tags.join(', '))}}${impact} \\\\`,
        `  ${escapeLatex(proj.summary)}`,
      ].join('\n');
    })
    .join('\n\\vspace{3pt}\n');

  const certsBlock = cv.certifications
    .map((cert) => {
      const title = cert.credentialUrl
        ? `\\href{${escapeLatexUrl(cert.credentialUrl)}}{\\textbf{${escapeLatex(cert.name)}}}`
        : `\\textbf{${escapeLatex(cert.name)}}`;
      return `  \\item ${title} --- ${escapeLatex(cert.issuer)} (${escapeLatex(cert.date)})`;
    })
    .join('\n');

  const skillsBlock = cv.skills
    .map((cat) => `  \\textbf{${escapeLatex(cat.title)} :} ${escapeLatex(cat.skills.join(', '))} \\\\`)
    .join('\n');

  const educationBlock = cv.education
    .map(
      (edu) =>
        `  \\textbf{${escapeLatex(edu.degree)}} \\hfill \\textit{${escapeLatex(edu.period)}} \\\\\n  \\textit{${escapeLatex(edu.school)}} \\\\`,
    )
    .join('\n');

  return `% Auto-generated on the fly from Portfolio V4 (${lang.toUpperCase()})
\\documentclass[a4paper,10pt]{article}

\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[margin=1.25cm]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}

\\pagestyle{empty}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{0pt}

\\titleformat{\\section}{\\vspace{-4pt}\\scshape\\raggedright\\large\\bfseries}{}{0em}{}[\\titlerule\\vspace{-4pt}]

\\begin{document}

\\begin{center}
  {\\LARGE \\textbf{${escapeLatex(cv.name.toUpperCase())}}} \\\\[3pt]
  \\textbf{${escapeLatex(cv.role)}} \\textperiodcentered{} ${escapeLatex(cv.location)} \\\\[2pt]
  \\small ${contactParts.join(' $|$ ')}
\\end{center}

\\section{${escapeLatex(cv.headings.summary)}}
${escapeLatex(cv.summary)}

\\section{${escapeLatex(cv.headings.experience)}}
${experienceBlock}

\\section{${escapeLatex(cv.headings.projects)}}
${projectsBlock}

\\section{${escapeLatex(cv.headings.certifications)} \\& ${escapeLatex(cv.headings.languages)}}
\\begin{itemize}[leftmargin=1.4em, itemsep=1pt, parsep=0pt, topsep=2pt]
${certsBlock}
  \\item \\textbf{${escapeLatex(cv.headings.languages)} :} ${escapeLatex(cv.languages.frenchLabel)} (${escapeLatex(cv.languages.frenchLevel)}) $|$ ${escapeLatex(cv.languages.englishLabel)} (${escapeLatex(cv.languages.englishLevel)})
\\end{itemize}

\\section{${escapeLatex(cv.headings.skills)}}
${skillsBlock}

\\section{${escapeLatex(cv.headings.education)}}
${educationBlock}

\\end{document}
`;
}

/** Triggers a browser download of the generated .tex source for the chosen language. */
export function downloadCvLatex(lang: Lang): void {
  const cv = buildCvModel(lang);
  const latex = generateCvLatex(lang);
  const blob = new Blob([latex], { type: 'text/x-tex;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${cv.filenameBase}.tex`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
