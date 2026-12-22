import { cmd, out, party, spin, step } from './lines.mjs';

const IMAGES = '/img/products/facet-examples';
const FILES = [{ name: 'Report.tsx', icon: 'react', depth: 0, open: true }, { name: 'data.json', icon: 'file', depth: 0 }, { name: 'package.json', icon: 'npm', depth: 0 }];

const pdf = {
  id: 'pdf', label: 'PDF', icon: 'pdf', title: 'A React component becomes a PDF',
  result: 'The page on the right is the real output of this template. Change the data and run it again to get next month’s report. Use facet html or facet png for a web page or an image.',
  parties: [party('template', 'Template + data', 'React and JSON', 'react', 'client'), party('facet', 'facet', 'builds the page', 'gear', 'proxy'), party('chrome', 'Chrome', 'prints it', 'chrome', 'storage')],
  steps: [
    step('template', 'facet', 'typescript', 'Write a component', 'Import pages, cards, lists and tables, or use your own components.', 'Report.tsx'),
    step('template', 'facet', 'file', 'Add the data', 'The same template works for every service, customer or month.', '-d data.json'),
    step('facet', 'facet', 'react', 'Render to HTML', 'React runs once and leaves a static page with its styles inside.', 'React → HTML'),
    step('facet', 'chrome', 'layers', 'Lay out the pages', 'Page sizes, margins, headers and footers come from the template.', 'page layout'),
    step('chrome', 'template', 'pdf', 'Get the file', 'Text stays selectable and diagrams stay sharp.', 'report.pdf'),
  ],
  screen: {
    kind: 'vscode', title: 'Report.tsx - reports - Visual Studio Code', project: 'REPORTS', folder: 'reports', branch: 'main', file: 'Report.tsx', fileIcon: 'react', language: 'tsx', mode: 'TypeScript JSX', path: 'Report.tsx', files: FILES, changed: [],
    code: [
      "import { BulletList, Document, Header, Page, Section, StatCard } from '@flanksource/facet';", '',
      'export default function Report({ data }) {', '  return (', '    <Document>', '      <Header title={data.service} subtitle={data.period} />', '      <Page>', '        <Section title="Key metrics">', '          <div className="grid grid-cols-3 gap-4">',
      '            {data.metrics.map(metric => <StatCard key={metric.label} {...metric} />)}', '          </div>', '        </Section>', '        <Section title="What changed">', '          <BulletList items={data.changes} />', '        </Section>', '      </Page>', '    </Document>', '  );', '}',
    ],
    lines: [
      cmd(1, 'facet pdf Report.tsx -d data.json -o out/report.pdf'),
      spin(2, 4, 'Generating PDF from template: Report.tsx'),
      out(4, ['green', '✓ '], 'PDF generated: out/report.pdf'),
    ],
  },
  aside: {
    kind: 'images', icon: 'pdf', title: 'report.pdf', caption: 'Rendered by facet from the template on this page.',
    images: [{ src: `${IMAGES}/report.webp`, alt: 'The finished report: a header, three metrics and a list of what changed', width: 1074, height: 760, show: '100%', at: 4 }],
  },
};

const office = {
  id: 'office', label: 'Word + PowerPoint', icon: 'word', title: 'Office files people can still edit',
  result: 'Headings, text, lists and tables stay editable. Diagrams and other complex visuals are inserted as pictures. Word and PowerPoint lay out text their own way, so pages can differ from the PDF.',
  parties: [party('template', 'Template', 'the same Report.tsx', 'react', 'client'), party('facet', 'facet', 'converts the page', 'gear', 'proxy'), party('file', 'Office file', 'for your readers', 'word', 'private')],
  steps: [
    step('template', 'facet', 'react', 'Use the same template', 'You don’t need a second version for Word.', 'Report.tsx'),
    step('facet', 'file', 'word', 'Make a document', 'Headings, lists and tables become real Word content.', 'facet docx'),
    step('facet', 'facet', 'layers', 'Split it into slides', 'Each page starts a slide. Long tables carry on to the next one.', 'one page, one slide'),
    step('facet', 'file', 'powerpoint', 'Make a deck', 'Slides are widescreen unless the template says otherwise.', 'facet pptx'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'reports: zsh', folder: 'reports',
    lines: [
      cmd(0, 'facet docx Report.tsx -d data.json -o out/report.docx'), spin(0, 1, 'Compiling and rendering template...'), out(1, ['green', '✓ '], 'DOCX generated: out/report.docx'),
      cmd(2, 'facet pptx Report.tsx -d data.json -o out/report.pptx'), spin(2, 3, 'Compiling and rendering template...'), out(3, ['green', '✓ '], 'PPTX generated: out/report.pptx'),
    ],
  },
  aside: {
    kind: 'tree', title: 'out/',
    nodes: [{ depth: 0, icon: 'word', title: 'report.docx', value: 'editable text', at: 1 }, { depth: 0, icon: 'powerpoint', title: 'report.pptx', value: 'editable slides', at: 3 }],
  },
};

const sizes = {
  id: 'sizes', label: 'Every size', icon: 'image', title: 'One design, every size you need',
  result: 'facet lays out the page again for each size, so nothing is stretched or cropped. These two patterns made 15 images. PDFs take the same option.',
  parties: [party('template', 'Canvas.tsx', 'one design', 'react', 'client'), party('facet', 'facet', 'knows the sizes', 'gear', 'proxy'), party('images', 'Images', 'one for each size', 'image', 'private')],
  steps: [
    step('template', 'facet', 'react', 'Design it once', 'Use flexible layout, as you would for a web page.', 'Canvas.tsx'),
    step('facet', 'facet', 'search', 'Choose the sizes', 'Name them one at a time or match a group with a pattern.', "'facebook-*'"),
    step('facet', 'images', 'image', 'Render each one', 'The size becomes part of the file name.', 'campaign-….png'),
  ],
  screen: {
    kind: 'terminal', icon: 'terminal', title: 'campaign: zsh', folder: '~',
    lines: [
      cmd(0, "facet png Canvas.tsx --sizes 'facebook-*' --sizes 'linkedin-*' -o out/campaign.png"), spin(1, 2, 'Capturing PNG...'),
      ...['facebook-cover', 'facebook-square', 'facebook-story', 'linkedin-post'].map(name => out(2, ['green', '✓ '], `PNG generated: out/campaign-${name}.png`)),
      out(2, ['dim', '… and 11 more']),
    ],
  },
  aside: {
    kind: 'images', icon: 'image', title: 'out/', caption: 'Four of the 15 images facet made from one template.',
    images: [
      { src: `${IMAGES}/facebook-cover.webp`, alt: 'Wide cover image', width: 700, height: 259, show: '100%', at: 2 }, { src: `${IMAGES}/facebook-square.webp`, alt: 'Square image', width: 700, height: 700, show: '32%', at: 2 },
      { src: `${IMAGES}/facebook-story.webp`, alt: 'Tall story image', width: 394, height: 700, show: '18%', at: 2 }, { src: `${IMAGES}/linkedin-post.webp`, alt: 'Post image', width: 700, height: 366, show: '40%', at: 2 },
    ],
  },
};

export default {
  eyebrow: 'How it works', heading: 'Write it in React.', muted: 'Send it as any file.',
  intro: 'A facet template is a React component. The command you run decides whether it becomes a PDF, an Office file, an image or a web page.',
  sequences: [pdf, office, sizes],
};
