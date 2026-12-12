/* =========================================================
   EDHU MATTUM EDIT PANNUNGA (ellaa details um inga thaan)
   1) index.html kooda 'images' folder create pannunga
   2) Photos ah andha folder la podunga
   3) Resume PDF ah 'resume.pdf' nu index.html kooda podunga
   ========================================================= */
const ME = {
  name: "Bhuvaneshwari M",
  email: "bhuvanamozhi7@gmail.com",
  photo: "images/hero.jpg",             // FULL-PAGE background photo (Home)
  heroPosition: "85% 30%",              // photo position (x% y%)
  aboutPhoto: "images/about.jpg",       // About Me photo
  resume: "resume.pdf",
  linkedin: "https://www.linkedin.com/in/bhuvaneshwari-m-84490b386",
  github: "https://github.com/bhuvanamozhi7-maker",
  portfolio: "https://bhuvanamozhi7-maker.github.io/portfolio/",
  youtube: "https://www.youtube.com/@bhuvicreations-x3z",
  about: "I am a second-year B.E. Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Sathyabama Institute of Science and Technology. I am interested in programming, Artificial Intelligence, Machine Learning and technology, and my goal is to become a Machine Learning Engineer. Alongside my studies, I enjoy building projects, creating digital content through Bhuvi Creations, and taking part in college symposiums and hackathons."
};

const EDU = [
  {t:"B.E. Computer Science and Engineering – AI &amp; ML", s:"Sathyabama Institute of Science and Technology<br>Second Year · CGPA: 7.9/10 · Expected Graduation: 2029"},
  {t:"Higher Secondary Education (12th)", s:"Government Higher Secondary School, Vazhaipandhal · 75%"},
  {t:"Secondary Education (10th)", s:"75%"}
];

const SKILLS = {
  "PROGRAMMING & WEB": ["Python Basics","Java Basics","HTML","CSS","JavaScript"],
  "AI TOOLS": ["ChatGPT","Gemini","Claude","Lovable","Bolt AI","NotebookLM"],
  "DEVELOPMENT TOOLS": ["VS Code","Eclipse","GitHub","Firebase","Vercel","Canva"]
};

/* src = main photo, more = extra photos (fullscreen la thumbnails ah varum), links = buttons */
const DATA = {
  projects: [
    {src:"images/proj-portfolio.jpg", title:"Personal Portfolio Website", sub:"HTML · CSS · JavaScript",
     blurb:"A personal portfolio website developed using HTML, CSS and JavaScript.",
     meta:[["Type","Web development"],["Built with","HTML, CSS, JavaScript"]],
     desc:"A personal portfolio website developed using HTML, CSS and JavaScript to present my skills, projects and certifications.",
     links:[{label:"LIVE SITE", url:"https://bhuvanamozhi7-maker.github.io/portfolio/"}]},
    {src:"images/proj-bobo.png", title:"Bobo's Magical Toy Adventure", sub:"Children's colouring book",
     blurb:"A 28-page children's colouring book project.",
     meta:[["Type","Children's colouring book"],["Length","28 pages"]],
     desc:"A 28-page children's colouring book project.",
     links:[]},
    {src:"images/proj-bhuvi-logo.jpg", more:["images/proj-bhuvi-channel.jpg"], title:"Bhuvi Creations", sub:"Tamil storytelling · AI content",
     blurb:"Tamil storytelling and AI-assisted cinematic content creation.",
     meta:[["Platform","YouTube"],["Focus","Tamil storytelling"],["Approach","AI-assisted cinematic content creation"]],
     desc:"A YouTube channel for Tamil storytelling and AI-assisted cinematic content creation.",
     links:[{label:"YOUTUBE CHANNEL", url:"https://www.youtube.com/@bhuvicreations-x3z"}]}
  ],
  certifications: [
    {src:"images/cert-nptel.jpg", title:"NPTEL – Programming in Java", sub:"Elite + Silver · Score 75%",
     meta:[["Issued by","NPTEL (IIT Kharagpur)"],["Result","Elite + Silver"],["Score","75%"],["Session","Jul–Oct 2026 · 12 weeks"]],
     desc:"Completed the 12-week NPTEL course Programming in Java with a consolidated score of 75% (online assignments 22.31/25, proctored exam 52.5/75) and earned the Elite + Silver certification."},
    {src:"images/cert-ibm.jpg", title:"IBM SkillsBuild – Build Your First Chatbot", sub:"Completed · 15 May 2026",
     meta:[["Issued by","IBM SkillsBuild"],["Completed on","15 May 2026"],["Learning hours","1 hr"]],
     desc:"Completion certificate for the IBM SkillsBuild course Build Your First Chatbot."},
    {src:"images/cert-python.jpg", title:"LearnTube.ai – Python Assessment", sub:"Certificate of Completion · 23 June 2026",
     meta:[["Issued by","LearnTube.ai"],["Date","23 June 2026"]],
     desc:"Certificate of Completion for the Python Assessment."},
    {src:"images/cert-wadhwani-letter.jpg", title:"Wadhwani Foundation – Ignite Bootcamp", sub:"Letter of Completion · 13 Sept 2026",
     meta:[["Issued by","Wadhwani Foundation"],["Completed on","13 September 2026"],["Training","18 hours"]],
     desc:"Letter of Completion for the Ignite Bootcamp Full programme, after completing all prescribed assessments within the defined timeline."}
  ],
  achievements: [
    {src:"images/ach-film.jpg", title:"First Position – Documentary Film Competition", sub:"Team SHERA · English and Literature Club",
     meta:[["Position","First Position"],["Team","SHERA"],["Film","The Lives Fighting Poverty"],["Organised by","Department of English and Literature Club"]],
     desc:"Secured first position in the Documentary Feature Film Competition for the film 'The Lives Fighting Poverty' as part of Team SHERA."},
    {src:"images/ach-speech.jpg", title:"Second Prize – State-Level Speech Competition", sub:"2025 · Honoured by school",
     meta:[["Result","Second Prize (State level)"],["Year","2025"],["School","Government Higher Secondary School, Vazhaipandhal"],["Class","12th A"]],
     desc:"Won second prize in a state-level speech competition in 2025. My school honoured the achievement with a memento."},
    {src:"images/ach-wadhwani-gold.jpg", title:"Wadhwani Foundation – Gold Certificate", sub:"Venture Idea Development",
     meta:[["Awarded by","Wadhwani Foundation"],["Programme","Ignite Bootcamp Full"],["Date","14 September 2026"],["Training","18 hours"]],
     desc:"Received a Gold Certificate for Venture Idea Development, recognising a Certified Practice Venture developed during the Ignite Bootcamp."},
    {src:"images/ach-ignitex-cert.jpg", more:["images/ach-ignitex-team.jpg"], title:"Student Coordinator – IGNITEX'26", sub:"National Level Symposium · 9–10 Sept 2026",
     meta:[["Role","Student Coordinator"],["Event","IGNITEX'26"],["Dates","09 and 10 September 2026"],["Organised by","School of Computing, Sathyabama Institute of Science and Technology"]],
     desc:"Served as a Student Coordinator for IGNITEX'26 and conducted two rounds of the event. For one round, I designed and developed an AI Puzzle game.",
     links:[{label:"AI PUZZLE GAME", url:"https://ai-puzzle-level-2.web.app"}]},
    {src:"images/ach-innovatex-1.jpg", more:["images/ach-innovatex-2.jpg"], title:"Coordinator – INNOVATEX", sub:"Sathyabama Institute of Science and Technology",
     meta:[["Role","Coordinator"],["Event","INNOVATEX"],["Venue","Sathyabama Institute of Science and Technology, Sriperumbudur Campus"]],
     desc:"Served as a coordinator for INNOVATEX at Sathyabama Institute of Science and Technology."},
    {src:"images/ach-sih-1.jpg", more:["images/ach-sih-2.jpg"], title:"Technical Role – SIH", sub:"Hackathon",
     meta:[["Role","Technical role"],["Event","SIH"]],
     desc:"Worked in a technical role at SIH."},
    {title:"Team Captain – Interview AI Coach", sub:"Startup idea"}
  ],
  learning: [
    {title:"Python for Data Science"},
    {title:"Data Structures and Algorithms"},
    {title:"Machine Learning"},
    {title:"Aptitude and Problem Solving"},
    {title:"English Communication"}
  ]
};

/* ============ RENDER (idhu edit panna venam) ============ */
const $ = s => document.querySelector(s);
const missing = src => { const d = document.createElement("div"); d.className = "ph"; d.innerHTML = "ADD PHOTO<br>" + src; return d; };
function mkImg(src, alt, cb){
  const i = new Image(); i.alt = alt; i.loading = "lazy"; i.src = src;
  i.onerror = () => { const p = missing(src); i.replaceWith(p); cb && cb(p); };
  return i;
}

$("#aboutText").textContent = ME.about;
$("#eduList").innerHTML = EDU.map(e => `<div><b>${e.t}</b><small>${e.s}</small></div>`).join("");
$("#skillList").innerHTML = Object.entries(SKILLS).map(([k,v]) =>
  `<div><h3>${k}</h3><div class="chips">${v.map(x => `<span>${x}</span>`).join("")}</div></div>`).join("");
$("#mailLink").textContent = ME.email; $("#mailLink").href = "mailto:" + ME.email;
$("#contactLinks").innerHTML = `<a href="${ME.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${ME.github}" target="_blank" rel="noopener">GitHub</a><a href="${ME.youtube}" target="_blank" rel="noopener">YouTube</a><a href="${ME.portfolio}" target="_blank" rel="noopener">Portfolio</a>`;
$("#foot").textContent = "© 2026 " + ME.name;
$("#heroLi").href = ME.linkedin; $("#heroGh").href = ME.github;
["#dlHero", "#dlResume2"].forEach(id => { $(id).href = ME.resume; $(id).setAttribute("download", "Bhuvaneshwari_M_Resume.pdf"); });
$("#layer").appendChild(mkImg(ME.photo, "Profile"));
$("#layer").style.setProperty("--pos", ME.heroPosition);
$("#aboutPic").appendChild(mkImg(ME.aboutPhoto, "About me"));

document.querySelectorAll(".grid").forEach(g => {
  (DATA[g.dataset.set] || []).forEach((d, n) => {
    const c = document.createElement("div");
    if (g.hasAttribute("data-text") || !d.src) {            /* text-only card */
      c.className = "card tx";
      c.innerHTML = `<span class="n">${String(n + 1).padStart(2, "0")}</span><b>${d.title}</b>${d.sub ? `<small>${d.sub}</small>` : ""}`;
      g.appendChild(c); return;
    }
    c.className = "card";
    const w = document.createElement("div"); w.className = "im";
    w.appendChild(mkImg(d.src, d.title));
    if (d.more && d.more.length) w.insertAdjacentHTML("beforeend", `<span class="badge">${d.more.length + 1} PHOTOS</span>`);
    c.appendChild(w);
    const cap = document.createElement("div"); cap.className = "cap";
    cap.innerHTML = `<b>${d.title}</b><small>${d.sub}</small>${d.blurb ? `<p>${d.blurb}</p>` : ""}`;
    if (d.links) {
      const l = document.createElement("div"); l.className = "lnks";
      d.links.forEach(k => {
        if (k.url) { const a = document.createElement("a"); a.href = k.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = k.label; a.onclick = e => e.stopPropagation(); l.appendChild(a); }
        else { const sp = document.createElement("span"); sp.textContent = k.label; sp.title = "Link will be added soon"; l.appendChild(sp); }
      });
      cap.appendChild(l);
    }
    c.appendChild(cap);
    c.onclick = () => openLb(d);
    g.appendChild(c);
  });
});

/* Fullscreen viewer with details at bottom */
function openLb(d){
  const im = $("#lb img"); im.style.display = "";
  im.onerror = () => im.style.display = "none";
  const all = [d.src, ...(d.more || [])], th = $("#lbTh");
  im.src = all[0]; th.innerHTML = "";
  if (all.length > 1) all.forEach((s, i) => {
    const t = new Image(); t.src = s; t.className = i ? "" : "on";
    t.onclick = () => { im.style.display = ""; im.src = s; th.querySelectorAll("img").forEach(x => x.classList.remove("on")); t.classList.add("on"); };
    th.appendChild(t);
  });
  $("#lbT").textContent = d.title;
  $("#lbM").innerHTML = (d.meta || []).map(m => `<span><b>${m[0]}</b>${m[1]}</span>`).join("");
  $("#lbD").textContent = d.desc || "";
  $("#lb").classList.add("on"); document.body.classList.add("lock");
}
/* Resume viewer */
$("#resumeBtn").onclick = () => {
  $("#rsFrame").src = ME.resume;
  $("#dlResume").href = ME.resume; $("#newTab").href = ME.resume;
  $("#rs").classList.add("on"); document.body.classList.add("lock");
};
function closeAll(){
  document.querySelectorAll(".ov").forEach(o => o.classList.remove("on"));
  $("#rsFrame").src = "about:blank"; document.body.classList.remove("lock");
}
document.addEventListener("keydown", e => e.key === "Escape" && closeAll());
$("#lb").addEventListener("click", e => e.target.id === "lb" && closeAll());

/* Mobile menu */
$("#menuBtn").onclick = () => $("#menuList").classList.toggle("open");
$("#menuList").onclick = () => $("#menuList").classList.remove("open");

/* Hero photo moves with the cursor (soft 3D tilt + parallax) */
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const layer = $("#layer");
let tx = 0, ty = 0, cx = 0, cy = 0;
if (!still){
  addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; });
  document.documentElement.addEventListener("mouseleave", () => { tx = 0; ty = 0; });
  (function loop(){
    if (scrollY < innerHeight){
      cx += (tx - cx) * .06; cy += (ty - cy) * .06;
      layer.style.transform = `rotateY(${cx * 4}deg) rotateX(${-cy * 3}deg) translate(${-cx * 16}px,${-cy * 10}px) scale(1.04)`;
    }
    requestAnimationFrame(loop);
  })();
}

/* ===== Scroll normally OR slide section to section ===== */
const slides = [...document.querySelectorAll(".hero, .blk, .contact")];
const ids = slides.map(s => s.id), N = slides.length;
let cur = -1;

const dots = document.createElement("div"); dots.className = "dots";
slides.forEach((s, i) => { const b = document.createElement("button"); b.setAttribute("aria-label", s.id); b.onclick = () => go(i); dots.appendChild(b); });
document.body.appendChild(dots);
const pager = document.createElement("div"); pager.className = "pager";
pager.innerHTML = '<button aria-label="Previous">‹</button><span></span><i></i><button aria-label="Next">›</button>';
document.body.appendChild(pager);
const [pPrev, pNext] = pager.querySelectorAll("button");
pPrev.onclick = () => step(-1); pNext.onclick = () => step(1);

function go(i){
  i = Math.max(0, Math.min(N - 1, i));
  slides[i].scrollIntoView({behavior: still ? "auto" : "smooth", block: "start"});
}
const step = d => go(Math.max(0, cur) + d);

function update(){
  let k = 0;
  slides.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * .4) k = i; });
  if (k === cur) return;
  cur = k;
  dots.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === cur));
  document.querySelectorAll("nav ul a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + ids[cur]));
  pager.querySelector("span").textContent = String(cur + 1).padStart(2, "0") + " / " + String(N).padStart(2, "0");
  pager.querySelector("i").style.setProperty("--p", ((cur + 1) / N * 100) + "%");
  history.replaceState(null, "", "#" + ids[cur]);
}
addEventListener("scroll", update, {passive:true});
addEventListener("resize", update);

document.querySelectorAll('nav a[href^="#"], .btns a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  e.preventDefault(); const i = ids.indexOf(a.getAttribute("href").slice(1)); if (i > -1) go(i);
}));

/* keyboard: ← → slide, ↑ ↓ / mouse wheel scroll normally */
const locked = () => document.body.classList.contains("lock");
addEventListener("keydown", e => {
  if (locked()) return;
  if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
});
/* phone: swipe left / right to slide, swipe up / down scrolls normally */
let sx = 0, sy = 0;
addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive:true});
addEventListener("touchend", e => {
  if (locked()) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
}, {passive:true});

/* content slides in from the side as you reach each section */
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("in", e.isIntersecting)), {threshold:.08});
document.querySelectorAll(".rv").forEach((el, i) => { if (i % 2) el.classList.add("r"); io.observe(el); });

const h = ids.indexOf(location.hash.slice(1));
if (h > 0) slides[h].scrollIntoView();
update();
