document.querySelector('#year').textContent = new Date().getFullYear();

const profiles = {
  intro: ['Learning.\nBuilding.\nDoing it again.', 'Aspiring software developer.\nAlways something new to figure out.'],
  tools: ['A few tools.\nA lot of\npossibilities.', 'Python, Java, C, C++\nHTML, CSS, JavaScript, SQL'],
  next: ['One idea.\nOne project.\nOne step on.', 'Build useful projects.\nGrow into a software developer.']
};
const codeSnippets = {
  intro: `const developer = {
  name: "Govind Upadhyay",
  education: "BCA",
  focus: [
    "Web development",
    "Python & data",
    "Creative projects"
  ],
  mindset: "Keep building"
};

developer.buildSomething();`,
  tools: `const toolbox = {
  languages: [
    "Python", "Java", "C", "C++"
  ],
  web: ["HTML", "CSS", "JavaScript"],
  data: ["SQL", "Data Analytics"],
  foundations: [
    "Data Structures",
    "Operating Systems",
    "Software Engineering"
  ]
};`,
  next: `const nextSteps = [
  "Strengthen JavaScript",
  "Explore TypeScript",
  "Build useful projects",
  "Keep learning in public"
];

for (const idea of nextSteps) {
  learn(idea);
  practice(idea);
  build(idea);
}`
};
function showCode(source) {
  const code = document.createElement('code');
  source.split(/("[^"\n]*"|\b(?:const|for|of)\b)/g).forEach(part => {
    if (part.startsWith('"') || /^(const|for|of)$/.test(part)) {
      const span = document.createElement('span');
      span.className = part.startsWith('"') ? 'code-string' : 'code-key';
      span.textContent = part;
      code.append(span);
    } else code.append(document.createTextNode(part));
  });
  document.querySelector('#profile-code').replaceChildren(code);
}
const profileButtons = document.querySelectorAll('[data-profile]');
profileButtons.forEach(button => button.addEventListener('click', () => {
  const profile = profiles[button.dataset.profile];
  showCode(codeSnippets[button.dataset.profile]);
  if (!profile) return;
  document.querySelector('.profile-title').textContent = profile[0];
  document.querySelector('.profile-description').textContent = profile[1];
  profileButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));

// Values stay in insertion order; only the removal rule changes between stack and queue.
const values = ['10', '20', '30'];
let mode = 'stack';
const form = document.querySelector('#stack-form');
const input = document.querySelector('#stack-value');
const list = document.querySelector('#stack-list');
const feedback = document.querySelector('#stack-feedback');
const push = document.querySelector('#push-stack');
const pop = document.querySelector('#pop-stack');
const modeButtons = document.querySelectorAll('[data-mode]');
function render(message) {
  const ordered = mode === 'stack' ? [...values].reverse() : [...values];
  list.replaceChildren();
  ordered.forEach((value, index) => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = value;
    item.append(label);
    if (index === 0) {
      const hint = document.createElement('small');
      hint.textContent = 'Next out';
      item.append(hint);
    }
    list.append(item);
  });
  if (!ordered.length) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Empty. Add a value to get started.';
    list.append(empty);
  }
  push.disabled = values.length >= 6;
  pop.disabled = values.length === 0;
  document.querySelector('#stack-count').textContent = values.length;
  feedback.textContent = `${message} ${values.length ? `Next out: ${ordered[0]}. Size: ${values.length}.` : 'The ' + mode + ' is empty.'}`;
}
modeButtons.forEach(button => button.addEventListener('click', () => {
  mode = button.dataset.mode;
  const isStack = mode === 'stack';
  modeButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('#lab-rule').textContent = isStack ? 'Last in. First out.' : 'First in. First out.';
  document.querySelector('#lab-explanation').textContent = isStack ? 'A stack removes the most recently added value. Think of undoing your last edit.' : 'A queue removes the earliest added value. Think of people waiting in a line.';
  document.querySelector('#diagram-label').textContent = isStack ? 'Next out / top' : 'Next out / front';
  document.querySelector('#diagram-foot').textContent = isStack ? 'New values arrive at the top.' : 'New values join at the back (bottom).';
  push.textContent = isStack ? 'Push' : 'Enqueue';
  pop.textContent = isStack ? 'Pop' : 'Dequeue';
  render(`Switched to ${mode}.`);
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) { feedback.textContent = 'Enter a value first; spaces alone do not count.'; input.focus(); return; }
  if (values.length >= 6) { feedback.textContent = 'The example holds six values. Remove one before adding another.'; return; }
  values.push(value);
  input.value = '';
  render(`Added ${value}.`);
  input.focus();
});
pop.addEventListener('click', () => {
  if (!values.length) return;
  const removed = mode === 'stack' ? values.pop() : values.shift();
  render(`Removed ${removed}.`);
});
document.querySelector('#clear-stack').addEventListener('click', () => {
  values.splice(0, values.length, '10', '20', '30');
  render('Reset to 10, 20, 30.');
});
render('Stack ready.');

// Reveal larger sections as they enter the viewport; the page remains fully readable without JS.
const fadeTargets = document.querySelectorAll('.skills, .signal-section, .playground, .next-section, .contact');
fadeTargets.forEach(item => item.classList.add('fade-target'));
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  fadeTargets.forEach(item => item.classList.add('is-visible'));
} else {
  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      fadeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  fadeTargets.forEach(item => fadeObserver.observe(item));
}

// Keep the sticky navbar oriented as the visitor moves through the page.
const navItems = [...document.querySelectorAll('.nav-links a')];
const navSections = navItems.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const setActiveNav = id => navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
navItems.forEach(link => link.addEventListener('click', () => setActiveNav(link.getAttribute('href').slice(1))));
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActiveNav(visible.target.id);
  }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, .2, .5] });
  navSections.forEach(section => navObserver.observe(section));
}


/* Accessible mobile navigation and reduced-motion-friendly case reveals */
const menuToggle=document.querySelector('.menu-toggle');
const mainNavigation=document.querySelector('#primary-navigation');
if(menuToggle&&mainNavigation){
 document.body.classList.add('js-nav');
 const closeMenu=()=>{mainNavigation.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation')};
 menuToggle.addEventListener('click',()=>{
  const opened=menuToggle.getAttribute('aria-expanded')!=='true';
  mainNavigation.classList.toggle('is-open',opened);
  menuToggle.setAttribute('aria-expanded',String(opened));
  menuToggle.setAttribute('aria-label',opened?'Close navigation':'Open navigation');
 });
 mainNavigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){closeMenu();menuToggle.focus()}});
 document.addEventListener('click',e=>{if(!mainNavigation.contains(e.target)&&!menuToggle.contains(e.target))closeMenu()});
 window.matchMedia('(min-width:601px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
}
const cases=document.querySelectorAll('.case-card');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}),{threshold:0.07});
 cases.forEach(card=>observer.observe(card));
}
