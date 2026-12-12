'use strict';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = one('.menu');
function setMenu(open) {
  one('header').classList.toggle('open',open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:1060px)').addEventListener('change', () => setMenu(false));

function initHomepage() {
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click',() => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

// In the standalone preview, both videos are ordinary links. Only a hosted
// speaker reel uses the inline excerpt. The NBC link always goes to YouTube.
const film = one('#film');
const reel = one('[data-film="speaker"]');
const localFile = !['http:', 'https:'].includes(location.protocol) || location.origin === 'null';
if (localFile) {
  one('.duration').textContent = '2:00';
} else if (typeof film.showModal === 'function') {
  reel.setAttribute('aria-haspopup','dialog');
  reel.addEventListener('click',event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = 'Dennis Kenney | Speaker reel';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube.com/embed/h8VRiK9IjRM?autoplay=1&playsinline=1&rel=0&start=0&end=45';
    one('#film-title').textContent = frame.title;
    one('#film-time').textContent = '45-second preview';
    one('#film .link').textContent = 'Watch the full reel on YouTube';
    one('#player').replaceChildren(frame);
    film.showModal();
  });
  film.addEventListener('close', () => one('#player').replaceChildren());
}

const programs = {
  corporate: {
    title: 'Corporate workshops & keynotes',
    intro: 'Planning a leadership offsite, sales meeting or conference? Start with the conversation you want your audience to have afterward.',
    sessions: [
      ['Interactive workshops', 'Teams bring their own decks. Each speaker practices making a recommendation, handling pushback and closing with a clear next step.'],
      ['Keynotes', 'Bring Dennis to your stage for a talk on executive presence, storytelling or speaking in the age of AI.'],
      ['Plan the format', 'Choose a short session, half day, full day or series. Share your event date, group size and goals when you get in touch.']
    ]
  },
  academic: {
    title: 'Academic & student coaching',
    intro: 'From a first admissions interview to a doctoral defense, practice explaining ideas in your own words and answering questions in real time.',
    sessions: [
      ['Researchers and faculty', 'Shape your job talk or dissertation defense around the contribution you’ve made. Rehearse questions from both specialists and people outside your field.'],
      ['Students and families', 'Prepare stories for an admissions interview, refine a speech or practice a debate round with live feedback.'],
      ['Universities and schools', 'Plan a group workshop on research presentations, performance anxiety or audience questions.']
    ]
  }
};
const offer = one('#offer');
all('[data-path]').forEach(button => button.addEventListener('click',() => {
  const program = programs[button.dataset.path];
  one('#offer-title').textContent = program.title;
  one('#offer .intro').textContent = program.intro;
  one('#offer .sessions').replaceChildren(...program.sessions.map(([name,description]) => {
    const p = document.createElement('p');
    const title = document.createElement('strong');
    title.textContent = name;
    p.append(title,description);
    return p;
  }));
  const pages = button.dataset.path === 'corporate'
    ? [['/speaking', 'Workshops and keynotes']]
    : [['/coaching/academic', 'Academic presentations'], ['/coaching/students', 'Student coaching']];
  one('.program-more').replaceChildren(...pages.map(([path,label]) => {
    const a = document.createElement('a');
    a.href = path;
    a.textContent = label;
    return a;
  }));
  offer.showModal();
  offer.scrollTop = 0;
}));

const stories = all('.quotes figure');
const indicators = stories.map((story,i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Show story from ' + story.querySelector('strong').textContent);
  dot.setAttribute('aria-current', String(i === 0));
  dot.addEventListener('click', () => showStory(i));
  one('.dots').append(dot);
  return dot;
});
let active = 0;
function showStory(index) {
  active = (index+stories.length)%stories.length;
  stories.forEach((story,i) => {
    story.hidden = i !== active;
    indicators[i].setAttribute('aria-current',String(i === active));
  });
}
one('.dots').addEventListener('keydown',event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const current = indicators.indexOf(event.target);
  showStory(current + (event.key === 'ArrowLeft' ? -1 : 1));
  indicators[active].focus();
});
let touch;
one('.quotes').addEventListener('touchstart',e => {touch=e.changedTouches[0];},{passive:true});
one('.quotes').addEventListener('touchend',e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6) showStory(active + (dx>0 ? -1 : 1));
  touch=null;
},{passive:true});

}
if (one("#film")) initHomepage();
