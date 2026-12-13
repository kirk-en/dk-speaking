import {readFileSync} from 'node:fs';
import {services,questions} from './ivy-content.mjs';

const site='https://ivylevelspeaking.com';
const consult='https://calendly.com/ivylevelspeaking/consultation';
const interview='https://www.youtube.com/watch?v=c4MzGrQ_yOI';
const buy='https://www.amazon.com/Unexpected-Stage-Reinvention-Authentic-Communication/dp/B0G1CMX1ZX';
const stories=JSON.parse(readFileSync('src/assets/testimonials.json','utf8'));
const esc=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const join=(data,html)=>data.map(html).join('\n');
const links={
  home:['/','Home'], about:['/about','About Dennis'], coaching:['/coaching','All coaching'],
  presentations:['/coaching/presentations','Executive presentations & pitches'],
  academic:['/coaching/academic','Academic job talks & defenses'],
  students:['/coaching/students','Student speech, debate & interviews'],
  nyc:['/coaching/nyc','Coaching in New York City'], boston:['/coaching/boston','Coaching in Boston'],
  speaking:['/speaking','Workshops & keynotes'], book:['/book','The book'],
  testimonials:['/testimonials','Client stories'], contact:['/contact','Contact'],missing:['/404','Page unavailable']
};
const coaching=['coaching','presentations','academic','students','nyc','boston'];
const icons={
  arrow:'M3 12h17m-7-7 7 7-7 7', external:'M5 19 19 5M6 5h13v13', down:'m5 9 7 7 7-7',
  play:'M7 4v16l13-8Z', pause:'M8 5v14M16 5v14', close:'M5 5l14 14M19 5 5 19', prev:'M21 12H4m7 7-7-7 7-7'
};
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='pause'?3:1.6}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const photos={
  classroom:['photo-grid/dennis-kenney-classroom',1440,960,'Dennis Kenney teaching a class and pointing toward students during a presentation'],
  campus:['photo-grid/harvard',1290,1261,'Dennis seated in a lecture hall'],
  podium:['photo-grid/cvision-podium',1320,862,'Dennis speaking from the lectern at C-Vision'],
  hero:['hero-cvision',2400,1200,'Dennis Kenney speaking at the C-Vision National Summit in New York'],
  summit:['photo-grid/cvision-stage',1320,878,'Dennis presenting The Power of Executive Presence to the audience','C-Vision National Summit, New York'],
  close:['photo-grid/cvision-closeup',1200,1500,'Dennis speaking at the C-Vision National Summit','C-Vision National Summit, New York'],
  harvard:['photo-grid/harvard-gsd-podium',1300,1456,'Dennis at the lectern at Harvard Graduate School of Design','Harvard Graduate School of Design'],
  ted:['photo-grid/dennis-photogrid-4',2500,2250,'Dennis Kenney on the TEDxBabson stage','TEDxBabson'],
  studio:['photo-grid/dennis-photogrid-2',1290,1358,'Dennis in a television studio with the camera in the foreground','On set with Dennis Kenney'],
  gma:['photo-grid/dennis-photogrid-3',1540,1150,'Dennis on the Good Morning America set','Good Morning America'],
  columbia:['photo-grid/dennis-photogrid-5',994,994,'Dennis at Columbia Business School','Columbia Business School'],
  class:['photo-grid/students',1290,1148,'Dennis with a class in a lecture hall'],
  event:['photo-grid/zemits-stage',1100,1471,'Dennis speaking at a Zemits event','Zemits'],
  author:['/dennis-kenney-the-unexpected-stage.jpg',1756,2336,'Dennis Kenney holding a copy of The Unexpected Stage'],
  cover:['/book-cover.png',1080,1661,'The Unexpected Stage by Dennis Kenney']
};
function image(key,early=false) {
  const [name,w,h,alt]=photos[key];
  const src=name.startsWith('/')?name:'/src/assets/'+name+'.jpg';
  return `<img width="${w}" height="${h}" src="${src}" alt="${esc(alt)}" ${early?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}
const photo=(key,early=false)=>`<figure class="photograph ${key}">${image(key,early)}${photos[key][4]?`<figcaption>${esc(photos[key][4])}</figcaption>`:''}</figure>`;
const label=text=>`<p class="label">${esc(text)}</p>`;
const link=(key,caption=links[key][1])=>`<a class="textlink" href="${links[key][0]}">${esc(caption)} ${icon('arrow')}</a>`;
const external=(href,caption,cls='textlink')=>`<a href="${href}" target="_blank" rel="noopener" class="${cls}">${esc(caption)} ${icon('external')}</a>`;
const book=(title='Book a free consultation')=>external(consult,title,'button');
const reel=()=>`<a class="reel" data-reel href="https://www.youtube.com/watch?v=h8VRiK9IjRM"><span>${icon('play')}</span>Watch the reel <small>0:45</small></a>`;
const brand=`<a class="brand" href="/" aria-label="Ivy Level Speaking home"><img src="/src/assets/ils-logo.png" width="40" height="52" alt=""><span>Ivy Level<small>Speaking</small></span></a>`;
function header(page) {
  const tab=(key,caption=links[key][1])=>`<a href="${links[key][0]}"${key===page?' aria-current="page"':''}>${esc(caption)}</a>`;
  return `<a class="skip" href="#main">Skip to content</a>
  <header><div class="wrap mast">
    ${brand}
    <button class="hamburger" aria-label="Open menu" aria-controls="mainnav" aria-expanded="false" type="button"><span></span><span></span></button>
    <nav aria-label="Main" id="mainnav">
      ${tab('about','About')}
      <details class="submenu"${coaching.includes(page)?' data-active':''}>
        <summary>Coaching ${icon('down')}</summary>
        <div class="flyout">${join(coaching,k=>tab(k))}</div>
      </details>
      ${tab('speaking','Workshops & keynotes')}${tab('testimonials')}${tab('book','The book')}${tab('contact')}
    </nav>
    <a class="outline" href="${consult}" target="_blank" rel="noopener">Book a <span>consultation</span><span>call</span>${icon('external')}</a>
  </div></header>`;
}
const social=[['LinkedIn','https://www.linkedin.com/in/denniskenney/'],['Instagram','https://www.instagram.com/stylewithden/'],['YouTube','https://www.youtube.com/@TheDennisKenney'],['TikTok','https://www.tiktok.com/@thedenniskenney']];
const footerLinks=keys=>join(keys,k=>`<a href="${links[k][0]}">${esc(links[k][1])}</a>`);
const footer=`<footer class="ink"><div class="wrap"><div class="footgrid">
<div>${brand}<p>New York City, Boston<br>and online worldwide</p></div>
<div><h2>Coaching</h2>${footerLinks(coaching)}</div>
<div><h2>Ivy Level Speaking</h2>${footerLinks(['about','speaking','testimonials','book','contact'])}</div>
<div><h2>Follow Dennis</h2>${join(social,([name,url])=>`<a href="${url}">${name} ${icon('external')}</a>`)}</div></div>
<div class="footnote"><span>© ${new Date().getFullYear()} Ivy Level Speaking</span><a href="#top">Back to top ${icon('arrow')}</a></div>
</div></footer>`;
function endcap(title='What are you preparing for?',body='Tell me about your audience, your date and what you want to happen when you finish speaking.'){
  return `<section id="contact" class="ink ending"><div class="wrap pad">${label('Free 30-minute consultation')}<h2>${esc(title)}</h2><p>${esc(body)}</p><div class="actions">${book()}${link('contact','Send an inquiry')}</div></div></section>`;
}
const logos=[
 ['HBS-styleguide-primary-logo-3-1024x507.png','Harvard Business School',153],
 ['Nyu-color.png','NYU',122],['Columbia-Business-School-Logo-FC-2.png','Columbia Business School',165],
 ['mit.png','MIT Sloan School of Management',102],['general-electric-logo-png-transparent.png','General Electric',58],
 [null,'Sanofi'],['GMA_logo_2021.png','Good Morning America',83],
 ['ABC-News-Logo-2007.png','ABC News',136],['forbes-logo-black-transparent.png','Forbes',119],
 ['nyt.png','The New York Times',202],['QVC-Logo.png','QVC',61],['Yahoo-logo.png','Yahoo',120]
];
function marquee() {
  const group=duplicate=>`<div class="marks"${duplicate?' aria-hidden="true"':''}>${join(logos,([file,alt,w])=>file?`<img src="/logos/${file}" width="${w}" height="62" decoding="async" alt="${duplicate?'':esc(alt)}">`:`<span class="mark-name">${esc(alt)}</span>`)}</div>`;
  return `<section class="credit" aria-label="Selected teaching, speaking and media appearances"><div class="wrap"><h2>Teaching, speaking &amp; media</h2>
  <button type="button" class="motion" aria-label="Pause logos" hidden>${icon('pause')}${icon('play')}</button></div>
  <div class="track"><div class="belt">${group(false)}${group(true)}</div></div></section>`;
}
const byline=story=>`<figcaption><strong>${esc(story.name)}</strong><span>${esc(story.title)}, ${esc(story.company)}</span></figcaption>`;
const excerpts=[
  'Dennis’s clear communication, empathy, and expertise significantly enhanced my public speaking abilities, ultimately helping me secure a highly coveted position.',
  'His tailored coaching has had a profoundly positive impact on my professional relationships and led to my recommendation for promotion.',
  'His guidance supported me in delivering authentic and confident presentations, ultimately helping me secure flyouts to my dream schools.',
  'Dennis has deep expertise in everything related to public speaking, which is visible in his teaching style through modeling gestures, movement, and tone.',
  'Dennis’s sessions with our students were incredibly successful, helping them manage performance anxiety and enhance their public speaking skills.',
  'His practical insights on how to captivate an audience and deliver complex ideas clearly were invaluable.'
];
function quote(i,hidden=false){
  if(!stories[i].quote.includes(excerpts[i])) throw Error('Check quote for '+stories[i].name);
  return `<figure${hidden?' hidden':''}><blockquote>“${esc(excerpts[i])}”</blockquote>${byline(stories[i])}</figure>`;
}
const proof=i=>`<section class="proof wrap pad">${label('Client stories')}${quote(i)}${link('testimonials','All client stories')}</section>`;
const dialogue=`<dialog id="film" aria-labelledby="film-title"><div><h2 id="film-title">Dennis Kenney · Speaker reel</h2><button aria-label="Close video">${icon('close')}</button></div><div id="player"></div><div><span>45-second preview</span>${external('https://www.youtube.com/watch?v=h8VRiK9IjRM','Full reel on YouTube')}</div></dialog>`;
function intro(tag,title,lead,pic,buttons){
  return `<section class="ink leadspace"><div class="wrap intro ${pic}">
    <div>${label(tag)}<h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p><div class="actions">${buttons}</div></div>
    ${photo(pic,true)}
  </div></section>`;
}
function list(title,rows,tag='What we’ll work on',extra='',picture='',id=''){
  return `<section${id?` id="${esc(id)}"`:""} class="wrap pad ${picture?"columns illustrated":"focus"}"><div>${label(tag)}<h2>${esc(title)}</h2>${picture?photo(picture):""}${extra}</div>
    <div class="notes">${join(rows,([name,body,page],i)=>`<div><span aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(name)}</h3><p>${esc(body)}</p>${page?link(page):''}</div></div>`)}</div></section>`;
}
const faq=data=>`<section class="mist"><div class="wrap pad columns"><div>${label('Frequently asked questions')}<h2>Before we meet</h2></div><div class="faq">${join(data,([q,a])=>`<details><summary>${esc(q)}${icon('down')}</summary><p>${esc(a)}</p></details>`)}</div></div></section>`;
const related=keys=>`<nav class="related wrap" aria-label="Related pages"><h2>Explore more</h2>${join(keys,k=>link(k))}</nav>`;
const lesson=([title,first,next,why])=>`<section class="ink lesson"><div class="wrap pad columns"><div>${label('Inside a rehearsal')}<h2>${esc(title)}</h2><p>${esc(why)}</p></div><div class="sample">${label('First draft')}<p>${esc(first)}</p>${label('Try it this way')}<p>${esc(next)}</p></div></div></section>`;
const profile=(tag,title,content,key,actions='',style='')=>`<section class="${style}"><div class="wrap pad profile">${photo(key)}<div>${label(tag)}<h2>${esc(title)}</h2>${join(content,t=>`<p>${esc(t)}</p>`)}${actions?`<div class="actions">${actions}</div>`:''}</div></div></section>`;
function service(key) {
  const s=services[key];
  const scene={presentations:'event',nyc:'gma',boston:'campus',academic:'harvard',students:'classroom'};
  return intro(s.label,s.headline,s.lead,s.photo,book(s.action)+link('coaching','All coaching'))+
    list(s.focus,s.notes)+lesson(s.lesson)+list('Inside a session',s.steps,'Working with Dennis',link('about','Meet your coach'),scene[key],'inside-a-session')+
    faq(questions[key])+(s.proof===null?'':proof(s.proof))+related(s.more)+endcap(s.close);
}
function home(){
  const paths=[
    ['summit','Executive coaching','Rehearse a pitch, a board update or an interview. Practice the answer to the question you’re least eager to hear.','presentations','Executive presentations'],
    ['event','Workshops & keynotes','Bring me to your next event or give your team a working session built around its own presentations.','speaking','Programs for organizations'],
    ['class','Academics & students','Get ready for a faculty job talk, dissertation defense, admissions interview or debate tournament.','academic','Academic coaching','students']
  ];
  return `<section class="hero ink"><div class="portrait">${image('hero',true)}</div>
    <div class="wrap"><div class="herotext">
      ${label('Dennis Kenney · Public speaking coach')}<h1>Speak like yourself<br>under pressure.</h1>
      <p class="lead">Bring your next pitch, job talk or keynote. We’ll rehearse it together, from the first line to the hardest question.</p>
      <div class="actions">${book()}${reel()}</div>
    </div></div></section>
    ${marquee()}
    <section class="wrap pad" id="services"><div class="service-title"><div>${label('Work with Dennis')}<h2>What’s on your calendar?</h2></div>${link('coaching','All coaching services')}</div>
      <div class="paths">${join(paths,([pic,title,lead,key,action,second])=>`<article>
      <a href="${links[key][0]}" class="pathphoto ${pic}" aria-label="${esc(action)}">${image(pic)}</a>
      <h3>${esc(title)}</h3><p>${esc(lead)}</p><div>${link(key,action)}${second?link(second,'Student coaching'):''}</div></article>`)}</div>
      <p class="cities">Meet in <a href="/coaching/nyc">New York City</a>, in <a href="/coaching/boston">Boston</a> or online from anywhere.</p>
    </section>
    <section id="about" class="ink"><div class="wrap pad profile">${photo('ted')}
    <div>${label('Meet your coach')}<h2>Dennis Kenney</h2>
    <p>My training at Carnegie Mellon was in theater. One habit stayed with me. Before I ask how a line sounds, I ask what I want it to do.</p>
    <p>I teach Strategic Communication at NYU Stern. Since 2021, I’ve coached more than 500 students, doctoral candidates and faculty members at Harvard Business School.</p>
    <p>In our first rehearsal, I’ll ask you the same question I’d ask an actor. What do you want the person listening to do next?</p>
    <div class="actions">${link('about','Read my story')}${external(interview,'Watch me on NBC · 5:09')}</div></div></div></section>
    <section id="results" class="wrap pad proof" aria-label="Client stories" aria-roledescription="carousel">${label('Client stories')}
    <div class="quotes" aria-live="polite" aria-atomic="true">${join([1,0,4,2,3,5],(n,i)=>quote(n,i>0))}</div>
    <div class="controls" hidden><button aria-label="Previous story">${icon('prev')}</button><span>01 / 06</span><button aria-label="Next story">${icon('arrow')}</button></div>
    ${link('testimonials','Read all client stories')}</section>
    <section class="mist rehearsal"><div class="wrap pad profile">${photo('studio')}<div>${label('Try this before your next presentation')}<h2>Turn off the first slide.</h2>
    <p>Imagine you have ten minutes to get a pilot approved. Your first slide says “Project overview.” What would you say if the screen went dark?</p>
    <blockquote>“I’m asking you to approve a small pilot so we can test demand before we expand.”</blockquote>
    <p>There’s your opening. Now we can work on the question you expect to hear next.</p>${link('presentations','See how we rehearse')}</div></div></section>
    <div id="book">${profile('The book','The Unexpected Stage',['From competitive hockey to the theater to Harvard, my path to coaching took a few turns. I wrote this book for anyone who has had to find their voice all over again.'],'cover',external(buy,'Find it on Amazon','button')+link('book','About the book'))}</div>
    ${endcap('Tell me about your audience.')}`;
}
function sessions(){
  const choices=[
    ['summit','Executive presence & pitches','Open a board meeting with the decision you need. Rehearse the objection most likely to derail your pitch.','presentations','Explore executive coaching'],
    ['campus','Interviews & personal brand','Go beyond your résumé. Practice telling a hiring panel about a choice you made, what you did and what changed.','contact','Plan an interview rehearsal'],
    ['gma','Media & on-camera training','Practice a live interview, check your framing and eye line, and answer a tough question in one clear sentence.','contact','Ask about media training'],
    ['columbia','Faculty job talks & research','Explain your contribution to someone outside your field. Then take questions from the specialist in the room.','academic','Explore academic coaching'],
    ['class','Students & families','Prepare for a speech, a debate round or an admissions interview. Students practice telling their own stories in their own words.','students','Explore student coaching'],
    ['podium','Company programs','Bring a pitch your team gives every week. We’ll rehearse it for two different clients and hear where each one starts listening.','speaking','See workshops & keynotes']
  ];
  return `<section id="practice" class="wrap pad">${label('Choose a focus')}<h2>Find your session</h2>
    <div class="paths sessions">${join(choices,([pic,title,body,key,action])=>`<article>
      <a href="${links[key][0]}" class="pathphoto ${pic}" aria-label="${esc(action)}">${image(pic)}</a>
      <h3>${esc(title)}</h3><p>${esc(body)}</p><div>${link(key,action)}</div>
    </article>`)}</div></section>`;
}
function coachingPage(){
  return intro('Private coaching','Public speaking coaching','Tell me where you’ll be speaking and who will be listening. We’ll work on the material you have to deliver and rehearse the questions that might follow.','studio',book()+`<a class="textlink" href="#practice">Explore coaching ${icon('down')}</a>`)+
  sessions()+lesson(['Get to the moment.', '“My biggest strength is leadership.”', '“On my second day, two teams asked me for opposite things. I had to get them in the same room.”','Imagine a hiring manager asking you about a strength. Give them a scene they can picture. Then show them the choice you made and what happened next.'])+proof(5)+related(['nyc','boston','about'])+endcap();
}
function speaking(){
  return intro('For organizations','Corporate workshops & keynotes','Bring a client pitch, a leadership update or a tough conversation to the room. Your team will practice it, receive feedback and deliver it again.','summit',link('contact','Discuss your event')+reel())+
  list('Choose a format',[
    ['A keynote for your event','At the C-Vision National Summit in New York I presented “Make Your Message Land: The Power of Executive Presence.” Let’s shape a talk around the moment your audience faces next.'],
    ['A hands-on workshop','We’ll choose a presentation your team already gives, listen to part of it together and practice a stronger version. Choose a single session, a half day or a full day.'],
    ['A series with individual coaching','Give your team time to apply the feedback between sessions. Leaders can bring a sensitive pitch or presentation into a private follow-up rehearsal.']
  ],'In person or online',book('Plan a workshop'),'podium')+
  profile('A workshop in practice','One deck, two audiences',['Take a product update your team gives every month. Deliver it first to an engineer, then to a buyer deciding whether to renew.','We’ll listen for the sentence where each person starts paying attention and move it up. Your team leaves with two usable openings for the same presentation.'],'event',link('contact','Tell me about your team'),'ink')+
  list('Topics for your audience',[
    ['Leadership communication','Explain a hard decision, acknowledge the trade-offs and tell people what changes for them.'],
    ['Storytelling for impact','Find a scene in your data or a client conversation that makes the point easier to remember.'],
    ['The confident presenter','Use a pause to settle the room, give your hands a purpose and recover after losing your place.'],
    ['Inclusive communication','Notice who gets heard in a meeting and practice ways to invite a contribution, handle a disagreement and give credit.'],
    ['Interviews and live Q&A','Practice a direct answer, a follow-up and a return to your main idea under time pressure.']
  ],'Keynotes & workshops','','close')+proof(4)+endcap('Planning an event?','Share your date, audience size, location and what you want people to be able to do afterward.');
}
function about(){
  return intro('About Dennis','Dennis Kenney','I founded Ivy Level Speaking to give people the kind of rehearsal actors get before opening night. A place to try the words out loud, take a note and try again.','ted',external('https://www.youtube.com/watch?v=zuG3YXpt4PI','Watch my TEDx talk','button')+external(interview,'NBC interview · 5:09'))+
  profile('From theater to television','Learning to read a room',['At Carnegie Mellon, where I earned my BFA in Drama with honors, I learned to listen for a shift in the audience. On television, I had to learn to do that with a camera.','For four years I worked as a branding consultant and on-air contributor at Good Morning America. I’ve also appeared on ABC News and QVC, and my work has been featured in The New York Times, Forbes and Yahoo Finance.'],'gma',reel())+
  profile('Teaching & research','The question behind my work',['I earned a master’s in communication with honors from Northwestern. My doctoral research at Johns Hopkins examines who gets the preparation they need to defend their research, especially when English is an additional language.','I teach Strategic Communication at NYU Stern and have led workshops at Harvard Business School for doctoral candidates and research fellows from more than 70 countries. At Columbia Business School and MIT, I’ve coached students preparing to present their work.'],'harvard',link('academic','Academic coaching'),'mist reverse')+
  list('Where I coach',[
    ['On stage','I’m a TEDx speaker and have served as head speaking director for TEDxHarvard. At the Harvard Graduate School of Design, I’ve helped four classes of Loeb Fellows shape their talks and stage the evening.'],
    ['At work','I coach leaders preparing for high-stakes meetings and speak at events including the C-Vision National Summit in New York.','speaking'],
    ['At school','I work privately with middle and high school students on speech, debate and admissions interviews.','students']
  ],'Ivy Level Speaking',link('book','My book, The Unexpected Stage'),'class')+endcap();
}
function bookPage(){
  return intro('A book by Dennis Kenney','The Unexpected Stage','I grew up on a hockey rink. I trained as an actor. Today, I work with speakers in boardrooms and classrooms. This is the story of the turns in between.','cover',external(buy,'Find it on Amazon','button')+link('about','About the author'))+
  profile('Inside the book','Starting over in a different room',['A change in roles can unsettle even a seasoned speaker. The habits that once came naturally suddenly feel unfamiliar.','In The Unexpected Stage, I pair stories from sports, theater, television and teaching with practical exercises for readers stepping into a new role or finding their footing after a setback.'],'author',external(buy,'See the book on Amazon'))+
  endcap('Bring the conversation to your audience.','Tell me about your group and the change they’re navigating. We can build a talk around that moment.');
}
function testimonials(){
  return `<section class="ink"><div class="wrap pad simple">${label('Client stories')}<h1>In their own words</h1><p class="lead">Executives, researchers and educators describe what changed when they put their work in front of an audience.</p></div></section>
  <section class="wrap pad gallery" aria-label="Client testimonials">${join([1,0,4,5,2,3],i=>{const s=stories[i];return `<figure><img src="/${s.logo}" alt="" width="136" height="52" loading="lazy"><blockquote>“${esc(s.quote)}”</blockquote>${byline(s)}</figure>`;})}</section>`+
  profile('On stage','See Dennis speak',['Watch my TEDx talk or take 45 seconds to see highlights from my speaking work.'],'ted',external('https://www.youtube.com/watch?v=zuG3YXpt4PI','Watch the TEDx talk')+reel(),'ink')+
  related(['presentations','academic','speaking'])+endcap();
}
function contact(){
  const topics=['Executive Coaching','Keynote Speaking','Team Workshop','Personal Brand and Image','Presentation or Pitch Prep','Student Coaching, Debate, and Interviews','Academic Coaching','Virtual Coaching','Media and On Air Training'];
  return `<section class="contact"><div class="wrap pad columns">
  <div>${label('Contact Dennis')}<h1>Let’s talk.</h1>
  <p>Tell me what’s coming up and when. For a workshop or keynote, please include your event date, location and approximate audience size.</p>
  <p>The first conversation is a free 15 minute consultation, with no obligation.</p>
  <div class="actions">${book()}</div>${photo('close')}</div>
  <div><h2>Send an inquiry</h2>
  <form id="inquiry" action="/.netlify/functions/sendMail" method="post">
    <label>Name<input name="name" autocomplete="name" maxlength="120" required></label>
    <label>Email<input type="email" name="email" autocomplete="email" maxlength="254" required></label>
    <label>Phone <span>(optional)</span><input type="tel" name="phone" autocomplete="tel" maxlength="40"></label>
    <fieldset><legend>What can I help you with? <span>(optional)</span></legend><div>
    ${join(topics,t=>`<label><input type="checkbox" name="services" value="${esc(t)}">${esc(t)}</label>`)}
    <label><input id="other-check" type="checkbox" name="services" value="Other" aria-controls="other-note">Other</label>
    </div><label hidden id="other-note">Other service<input name="other" maxlength="150"></label></fieldset>
    <label>Message<textarea name="message" required rows="5" maxlength="8000"></textarea></label>
    <label class="newsletter"><input type="checkbox" name="newsletter">Subscribe to the Ivy Level Speaking newsletter</label>
    <button class="button" type="submit" disabled>Send inquiry ${icon('arrow')}</button>
    <noscript>Enable JavaScript to send this form, or use the consultation link to choose a time.</noscript>
  </form><p id="notice" role="status" aria-live="polite" tabindex="-1"></p></div>
  </div></section>`;
}
const general={
  home:['Public Speaking Coach Dennis Kenney | Ivy Level Speaking','Work with Dennis Kenney on public speaking, executive presentations, job talks and interviews. Coaching, workshops and keynotes in NYC, Boston and online.',home],
  coaching:['Public Speaking & Executive Coaching | Ivy Level Speaking','Explore one-on-one coaching for pitches, interviews, public speaking, on-camera appearances, research presentations, admissions and student debate.',coachingPage],
  about:['About Dennis Kenney | Public Speaking Coach & TEDx Speaker','Meet Dennis Kenney, founder of Ivy Level Speaking, NYU Stern instructor, TEDx speaker and communication coach at Harvard Business School and Columbia Business School.',about],
  speaking:['Corporate Workshops & Keynote Speaker | Dennis Kenney','Book Dennis Kenney for a tailored keynote or hands-on communication workshop. Teams practice client pitches, leadership updates and live Q&A in person or online.',speaking],
  testimonials:['Client Stories | Dennis Kenney | Ivy Level Speaking','Read firsthand accounts from executives, faculty and researchers who worked with Dennis Kenney on presentations, communication and academic job talks.',testimonials],
  book:['The Unexpected Stage by Dennis Kenney | Ivy Level Speaking','Explore Dennis Kenney’s memoir and practical guide to reinvention, communication and finding your voice, from competitive hockey to the stage and the classroom.',bookPage],
  contact:['Contact Dennis Kenney | Ivy Level Speaking','Contact Dennis Kenney to discuss a coaching session, team workshop or keynote. Send an inquiry or book a free consultation.',contact],
  missing:['Page unavailable | Ivy Level Speaking','Find public speaking coaching with Dennis Kenney.',()=>`<div class="wrap pad simple">${label('404')}<h1>We couldn’t find that page.</h1><div class="actions">${link('home','Return home')}${link('coaching')}</div></div>`]
};
function metadata(key,title,description) {
  const url=site+links[key][0], s=services[key], org=site+'/#organization', author=site+'/#dennis';
  const graph=[
    {'@id':org,'@type':'ProfessionalService',name:'Ivy Level Speaking',url:site+'/',logo:site+'/logo.svg',image:site+'/og-image.jpg',areaServed:['New York City','Boston','Worldwide'],founder:{'@id':author},sameAs:['https://www.instagram.com/ivylevelspeaking/']},
    {'@id':author,'@type':'Person',name:'Dennis Kenney',url:site+'/about',jobTitle:'Public speaking coach and keynote speaker',sameAs:social.map(pair=>pair[1])},
    {'@type':key==='contact'?'ContactPage':key==='about'?'AboutPage':'WebPage',url,name:title,description,publisher:{'@id':org}}
  ];
  if(s||key==='speaking'||key==='coaching') graph.push({'@type':'Service',url,name:s?.headline||links[key][1],description,provider:{'@id':org},areaServed:s?.area||'Worldwide'});
  if(questions[key])graph.push({'@type':'FAQPage',mainEntity:questions[key].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  if(key==='book')graph.push({'@type':'Book',name:'The Unexpected Stage',url,author:{'@id':author},image:site+'/book-cover.png',sameAs:buy});
  if(key!=='home'){
    const trail=['home',...(s?['coaching']:[]),key];
    graph.push({'@type':'BreadcrumbList',itemListElement:trail.map((k,i)=>({'@type':'ListItem',position:i+1,name:links[k][1],item:site+links[k][0]}))});
  }
  return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${key==='missing'?'noindex':'index,follow,max-image-preview:large'}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Ivy Level Speaking">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${site}/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>`;
}
export function renderSite(){
  const pages={};
  for(const [key,[path]] of Object.entries(links)){
    const s=services[key];
    const [title,description,content]=s?[s.title,s.description,()=>service(key)]:general[key];
    const body=content();
    pages[path]=`<!doctype html>
<html lang="en"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#091b2c">
  ${metadata(key,title,description)}
  <link rel="icon" type="image/png" href="/favicon.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" as="font" type="font/ttf" href="/src/assets/fonts/Spectral-300.ttf" crossorigin>
  <link rel="stylesheet" href="/ivy-landing.css">
  <script type="module" src="/ivy-landing.js"></script>
</head>
<body id="top" data-page="${key}">
${header(key)}
<main id="main">${body}</main>
${footer}
${body.includes('data-reel')?dialogue:''}
</body></html>`;
  }
  return pages;
}
