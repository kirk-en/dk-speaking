import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Direct requests and link previews should get each page's own metadata
// before React loads. Keep these descriptions in sync with usePageMeta.
const routes = {
  "about": [
    "About Dennis Kenney | Professor, Coach, and Branding Expert | Ivy Level Speaking",
    "Dennis Kenney is a professor of Strategic Communication at NYU Stern, a coach at Harvard Business School, a TEDx speaker, and the bestselling author of The Unexpected Stage."
  ],
  "coaching/academic": [
    "Academic Job Talk Coaching for PhD Candidates | Dennis Kenney",
    "Rehearse your faculty job talk with Dennis Kenney, a coach at Harvard Business School, Columbia Business School, and MIT. Clarify your contribution and practice faculty questions, online."
  ],
  "book": [
    "The Unexpected Stage by Dennis Kenney | Amazon Bestseller",
    "The Unexpected Stage by Dennis Kenney is a guide to reinvention, authenticity, and communication, drawn from a career on stage, on television, and in the classroom."
  ],
  "coaching": [
    "Executive Communication Coaching | Dennis Kenney | Ivy Level Speaking",
    "One on one coaching in executive presence, interview and job talk preparation, media training, personal brand, academic presentations, and student speech and debate. In person or virtual."
  ],
  "contact": [
    "Contact Dennis Kenney | Book a Free Consultation | Ivy Level Speaking",
    "Book a free 30-minute consultation with executive communication coach Dennis Kenney, or send a message about coaching, keynotes, and workshops."
  ],
  "speaking": [
    "Communication Workshops for Teams and Keynotes | Dennis Kenney | Ivy Level Speaking",
    "Communication workshops for leadership, sales, and technical teams, plus keynotes on executive presence. Dennis Kenney comes to your organization in person or works with your team online."
  ],
  "testimonials": [
    "Client Testimonials | Dennis Kenney | Ivy Level Speaking",
    "What executives, faculty, and students say about working with communication coach Dennis Kenney."
  ],
  "coaching/nyc": [
    "Public Speaking Coach in NYC | Dennis Kenney | Ivy Level Speaking",
    "Prepare for a board meeting, pitch, or speech with Dennis Kenney, NYU Stern professor and executive communication coach. Private coaching online or in person in New York City."
  ],
  "coaching/boston": [
    "Executive Presence Coach in Boston | Dennis Kenney | Ivy Level Speaking",
    "Explain complex work, handle interruptions, and lead a room with clarity. Executive presence coaching with Dennis Kenney online or in person in the Boston area."
  ],
  "coaching/students": [
    "Private Public Speaking and Debate Coaching for Students | Ivy Level Speaking",
    "Private online coaching with Dennis Kenney for middle school and high school students preparing for speeches, debates, and school or college interviews."
  ]
};

const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function publishPages(dir) {
  const output = name => join(dir, name);
  const shell = readFileSync(output('index.html'), 'utf8');
  const home = readFileSync(output('ivy-home.html'), 'utf8');
  const presentation = readFileSync(output('ivy-presentations.html'), 'utf8');
  if (!shell.includes('id="root"') || [home, presentation].some(html =>
    /noindex|href="\/ivy-(home|presentations)/i.test(html) || !html.includes('<h1'))) {
    throw new Error('Check production pages and crawl settings before publishing.');
  }
  mkdirSync(output('coaching'), { recursive: true });
  for (const [path, values] of Object.entries(routes)) {
    const [title, description] = values.map(escapeHtml);
    const url = 'https://ivylevelspeaking.com/' + path;
    const html = shell
      .replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
      .replace(/(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*/g, (_, prefix) => prefix + description)
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*/, (_, prefix) => prefix + title)
      .replace(/(<(?:meta\s+property="og:url"\s+content|link\s+rel="canonical"\s+href)=")[^"]*/g, (_, prefix) => prefix + url)
      .replace(/<main>[\s\S]*?<nav>/, '<main><h1>' + title.split(' | ')[0] + '</h1><p>' + description + '</p><nav>');
    if (!html.includes('rel="canonical" href="' + url + '"') || !html.includes('<title>' + title + '</title>')) {
      throw new Error('Check metadata for ' + path);
    }
    writeFileSync(output(path + '.html'), html);
  }
  // Keep the original application for the remaining router paths.
  renameSync(output('index.html'), output('app.html'));
  renameSync(output('ivy-home.html'), output('index.html'));
  renameSync(output('ivy-presentations.html'), output('coaching/presentations.html'));
}
