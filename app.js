
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* Source d'origine, lue avant toute modification : sert à régénérer la page au moment de publier. */
const SRC={head:$$('head [data-k]').map(e=>e.outerHTML).join('\n'),site:$('#site').outerHTML,adm:$('#adm').outerHTML,misc:$('#misc').outerHTML,pics:$('#pics').textContent,app:$('#app').textContent};
const build=d=>'<!doctype html>\n<html lang="fr">\n<head>\n'+SRC.head+'\n</head>\n<body>\n'+SRC.site+'\n'+SRC.adm+'\n'+SRC.misc+'\n<div id="bar" hidden></div><div id="toast" role="status" hidden></div>\n<script type="application/json" id="pics">'+SRC.pics+'<\/script>\n<script type="application/json" id="data">'+JSON.stringify(d).replace(/</g,'\\u003c')+'<\/script>\n<script id="app">'+SRC.app+'<\/script>\n</body>\n</html>\n';
let DATA=JSON.parse($('#data').textContent);
const clone=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const img=s=>/^img\/[\w-]+\.webp$/.test(s||'')||/^data:image\/(png|jpeg|webp|gif);base64,[\w+/=]+$/.test(s||'')?s:'';
const url=s=>/^https:\/\/[^\s"'<>]+$/i.test(s||'')?s:'';
let lang='fr';try{lang=localStorage.getItem('lang')==='en'?'en':'fr'}catch{}
const L=(fr,en)=>lang==='en'&&en?en:fr;

/* ---------- Images ---------- */
const K='#0a2148',PIC=JSON.parse(SRC.pics);
const CAT={
gestion:{pic:'gestion',c:'#9bd0ff',fr:'Gestion de projet',en:'Project management',dfr:'Planification, coordination et livraison de projets de formation digitale, du concept à la mise en œuvre.',den:'Planning, coordinating and delivering digital learning projects, from concept to implementation.'},
elearning:{pic:'laptop',c:'#ffa06a',fr:'Conception e-learning',en:'E-learning design',dfr:'Modules interactifs Articulate Storyline 360 et H5P, conçus avec les experts métier.',den:'Interactive Articulate Storyline 360 and H5P modules, designed with subject matter experts.'},
lms:{pic:'cap',c:'#7fb4ff',fr:'Administration LMS',en:'LMS management',dfr:'Mise en ligne des cours, gestion des utilisateurs, intégration SCORM, suivi et reporting.',den:'Course publishing, user management, SCORM integration, tracking and reporting.'},
media:{pic:'media',c:'#ffdb6b',fr:'Design et multimédia',en:'Design and multimedia',dfr:'Graphismes, animations, vidéos et voix off pour la formation, les présentations et la communication.',den:'Graphics, animations, videos and voice-over for training, presentations and communication.'},
data:{pic:'data',c:'#86e6b9',fr:'Excel avancé',en:'Advanced Excel',dfr:'Analyse de données, tableaux croisés dynamiques, formules avancées et tableaux de bord.',den:'Data analysis, PivotTables, advanced formulas and dashboards.'},
ia:{pic:'ia',c:'#ffb3d4',fr:'IA générative',en:'Generative AI',dfr:'Des outils d\'IA pour gagner en efficacité, résoudre des problèmes et produire du contenu digital.',den:'AI tools to work faster, solve problems and develop digital content.'}};
const cat=k=>CAT[k]?k:'elearning',cn=k=>L(CAT[cat(k)].fr,CAT[cat(k)].en);
const ico=(p,c=K)=>`<svg viewBox="0 0 30 30" fill="none" stroke="${c}" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const art=k=>`<span class="art" style="--c:${CAT[k=cat(k)].c}"><img src="${PIC[CAT[k].pic]}" alt=""></span>`;
const cover=p=>img(p.imgs?.[0])?`<img src="${img(p.imgs[0])}" alt="">`:art(p.cat);
const me=p=>img(p.photo)?`<div class="sh"></div><div class="cl"><img src="${img(p.photo)}" alt="Rayan Chobti"></div>`:'<div class="sh"></div>';

/* ---------- Contenu du CV ---------- */
const TOOLS=[['Articulate Storyline 360','#ff7a30'],['H5P','#3a9bff'],['SCORM','#2fce86'],['Adobe Creative Suite','#ff7ab5'],['Audacity','#ffc81a'],['Microsoft Excel','#1463ff']];
const WAY=[
['Analyser le besoin','Analyse the need','Besoins de formation, planning et coordination des parties prenantes.','Training needs, planning and stakeholder coordination.','<circle cx="13" cy="13" r="9"/><path d="M20 20l7 7M9 13h8M13 9v8"/>'],
['Concevoir avec les experts','Design with experts','Le contenu technique devient une expérience d\'apprentissage engageante.','Technical content becomes an engaging learning experience.','<circle cx="10" cy="10" r="5"/><circle cx="22" cy="12" r="4"/><path d="M2 26c0-6 4-8 8-8s8 2 8 8M20 19c5-1 8 2 8 7"/>'],
['Produire','Produce','Modules interactifs, graphismes, animations, vidéos et voix off.','Interactive modules, graphics, animations, videos and voice-over.','<rect x="3" y="6" width="24" height="18" rx="4"/><path d="M12 11l7 4-7 4z"/>'],
['Publier','Publish','Intégration SCORM et mise en ligne des cours sur le LMS.','SCORM integration and course publishing on the LMS.','<path d="M15 20V4M8 10l7-7 7 7M4 19v7h22v-7"/>'],
['Suivre','Track','Progression des apprenants, reporting et évaluation des acquis.','Learner progress, reporting and evaluation of outcomes.','<path d="M3 4v22h24M8 19l6-7 5 4 7-9"/>']];
const XP=[
['#1463ff','Chef de projet digital learning','Digital learning project manager',"SEAAL, Société des Eaux et de l'Assainissement d'Alger",['2025 à aujourd\'hui','2025 to present'],[
['Pilotage de la conception, du développement et du déploiement de modules e-learning interactifs avec Articulate Storyline 360 et H5P.','Led the design, development and deployment of interactive e-learning modules with Articulate Storyline 360 and H5P.'],
['Gestion de projets de bout en bout : délais, qualité et satisfaction des parties prenantes.','Managed projects end to end: on-time delivery, quality standards and stakeholder satisfaction.'],
['Travail avec les experts métier pour transformer des contenus techniques en expériences d\'apprentissage.','Worked with subject matter experts to turn technical content into learning experiences.'],
['Administration du LMS : publication des cours, suivi des apprenants, intégration SCORM et reporting.','Administered the LMS: course publishing, learner tracking, SCORM integration and reporting.'],
['Production de graphismes, d\'animations, de vidéos et de voix off.','Produced graphics, animations, videos and voice-over.']]],
['#ff7a30','Développement RH','HR development','Concept Emballage',['2025','2025'],[
['Suivi des présences, des heures, des congés et du reporting RH.','Monitored attendance, timekeeping, leave requests and HR reporting.'],
['Préparation de la paie : vérification des présences, des heures supplémentaires et des dossiers.','Assisted in payroll preparation: attendance, overtime and employee records.'],
['Mise à jour des bases de données RH, des dossiers du personnel et des documents administratifs.','Maintained HR databases, personnel files and administrative documents.'],
['Appui au recrutement et à l\'intégration, dans le respect des règles de l\'entreprise.','Supported recruitment and onboarding in line with company policies.']]],
['#ffc81a','Apprenti gestion de la formation et conception e-learning','Training management and e-learning design apprentice','Algérie Télécom',['2024 à 2025','2024 to 2025'],[
['Conception et développement de modules interactifs avec Articulate Storyline 360 et H5P.','Designed and developed interactive modules with Articulate Storyline 360 and H5P.'],
['Contribution aux supports multimédias : graphismes, vidéos et évaluations.','Contributed to multimedia materials: graphics, videos and assessments.'],
['Publication de cours SCORM sur le LMS et suivi de la progression des apprenants.','Published SCORM courses on the LMS and monitored learner progress.'],
['Participation à l\'analyse des besoins et à l\'évaluation des acquis.','Took part in training needs analysis and the evaluation of learning outcomes.']]]];
const ED=[['Technicien supérieur en gestion des ressources humaines','Higher technician diploma in human resources management','Institut de Ben Aknoun','Institute of Ben Aknoun','2022 – 2025'],['Master en droit des contrats','Master\'s degree in contract law','Université d\'Alger, faculté de droit','University of Algiers, faculty of law','2021 – 2023'],['Licence en droit privé','Bachelor\'s degree in private law','Université d\'Alger, faculté de droit','University of Algiers, faculty of law','2018 – 2021']];
const LG=[['Arabe','Arabic',['Langue maternelle','Native'],100,'#ff7a30'],['Français','French',['C1','C1'],84,'#1463ff'],['Anglais','English',['C1','C1'],84,'#ffc81a']];

/* ---------- Animations ---------- */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,H=document.documentElement;
let still=calm;try{const v=localStorage.getItem('still');if(v)still=v==='1'}catch{}
H.classList.toggle('mv',!still);H.classList.toggle('still',still);$('#mo').hidden=false;
/* La boîte « module » roule sans arrêt le long de la méthode tant que la section est à l'écran. */
let raf=0,seen0=false,t0=0;const STEP=1500,REST=900;
const ride=now=>{raf=0;const ol=$('#way');if(still||!seen0||$('#site').hidden)return;
 const li=$$(':scope>li:not(.gow)',ol),N=li.length-1;let w=$('.gow',ol);
 if(!w){w=document.createElement('li');w.className='gow';w.setAttribute('aria-hidden','true');w.innerHTML=`<img class="trv" src="${PIC.pack}" alt="">`;ol.append(w)}
 t0||=now;const t=(now-t0)%(N*STEP+REST*2),x=Math.max(0,Math.min(N,(t-REST*.4)/STEP)),i=Math.min(N-1,Math.floor(x)),f=x-i,e=f<.5?2*f*f:1-2*(1-f)*(1-f);
 const c=l=>{const b=l.firstElementChild;return[l.offsetLeft+b.offsetLeft+b.offsetWidth/2,l.offsetTop+b.offsetTop+b.offsetHeight/2]},p=c(li[i]),q=c(li[i+1]),end=N*STEP+REST*1.5;
 w.style.transform=`translate(${p[0]+(q[0]-p[0])*e-30}px,${p[1]+(q[1]-p[1])*e-25-Math.sin(f*Math.PI)*7}px) rotate(${Math.sin(f*Math.PI*2)*7}deg)`;
 w.style.opacity=t<250?t/250:t>end?Math.max(0,1-(t-end)/300):1;
 li.forEach((l,k)=>{const on=x>=k-.04&&(k||t>REST*.3);if(on!==l.classList.contains('ok')){l.classList.toggle('ok',on);if(on)l.firstElementChild.animate?.([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'})}});
 raf=requestAnimationFrame(ride)};
const travel=()=>{cancelAnimationFrame(raf);raf=0;t0=0;if(still){$('#way .gow')?.remove();$$('#way li').forEach(l=>l.classList.remove('ok'));return}raf=requestAnimationFrame(ride)};
const look=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target,v=e.isIntersecting;
  if(t.matches('.ul')){if(v&&t.classList.contains('wait')){t.classList.remove('wait');t.classList.add('go')}}
  else if(t.matches('.late'))v&&t.classList.add('on');else if(t.id==='lg')v&&t.classList.remove('wait');
  else t.classList.toggle('away',!v)}),{threshold:.01});
 $$('#site .ul').forEach(e=>{e.classList.add('wait');io.observe(e)});$('#lg').classList.add('wait');[...$$('#site .late,#site section'),$('#lg')].forEach(e=>io.observe(e));
 new IntersectionObserver(es=>{seen0=es.at(-1).isIntersecting;if(seen0&&!raf)travel()}).observe($('#way'));
 const col=$('.col');if(matchMedia('(hover:hover)').matches)$('.hero').addEventListener('pointermove',e=>{if(still)return;const r=col.getBoundingClientRect();col.style.setProperty('--mx',Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/r.width)).toFixed(3));col.style.setProperty('--my',Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/r.height)).toFixed(3))})};

/* ---------- Site ---------- */
let filt='',every=false;
const A={draft:clone(DATA),dirty:false,tab:'projets',edit:null,busy:false,can:false,art:null,dl:null};
const D=()=>A.dirty?A.draft:DATA;
const swap=()=>{document.documentElement.lang=lang;$$('#site [data-en]').forEach(e=>{e.dataset.fr??=e.textContent;e.textContent=lang==='en'?e.dataset.en:e.dataset.fr});$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang))};
const seen=()=>D().projects.filter(p=>!p.hidden);
const projects=()=>{const all=seen(),ks=Object.keys(CAT).filter(k=>all.some(p=>cat(p.cat)===k));if(!ks.includes(filt))filt='';
 $('#chips').hidden=ks.length<2;$('#chips').innerHTML=[['',L('Tous','All')],...ks.map(k=>[k,cn(k)])].map(([k,n])=>`<button data-f="${k}" aria-pressed="${k===filt}">${n}</button>`).join('');
 $('#exn').hidden=!all.some(p=>p.demo);const sel=all.filter(p=>!filt||cat(p.cat)===filt),max=matchMedia('(max-width:560px)').matches?4:6,cut=!filt&&!every&&sel.length>max;$('#more').hidden=!cut;$('#more').textContent=L(`Voir les ${sel.length} projets`,`See all ${sel.length} projects`);
 $('#pj').innerHTML=(cut?sel.slice(0,max):sel).map(p=>`<li><button class="card" data-p="${esc(p.id)}"><span class="cov">${cover(p)}</span><div><small>${esc([cn(p.cat),p.year].filter(Boolean).join(', '))}${p.demo?`<b class="ex">${L('Exemple','Example')}</b>`:''}</small><h3>${esc(L(p.title,p.titleEn))}</h3><p>${esc(L(p.desc,p.descEn))}</p><b class="go">${L('Voir le projet','See the project')}</b></div></button></li>`).join('')||`<li class="none">${L('Les projets arrivent bientôt.','Projects are coming soon.')}</li>`};
const site=()=>{swap();const p=D().profile,tel=(p.phones||[]).filter(Boolean),t=n=>`<a href="tel:${esc(n.replace(/[^\d+]/g,''))}">${esc(n)}</a>`;
 $('#intro').textContent=L(p.intro,p.introEn);const mh=me(p);if($('#me')._h!==mh){$('#me')._h=mh;$('#me').innerHTML=mh}$('#me').classList.toggle('full',!p.cut);
 if(!$('#t1').firstChild){$('#t1').innerHTML=['a','b','c'].map(k=>`<img class="${k}" src="${PIC['l'+k]}" alt="">`).join('');$('#t2').innerHTML=`<img src="${PIC.cap}" alt="">`;$$('#site [data-pic]').forEach(i=>i.src=PIC[i.dataset.pic]);const b=$('#bot');b.style.backgroundImage=`url(${PIC.wave}),url(${PIC.wave2})`;b.style.setProperty('--ra',PIC.ratio)}
 $('#mo').textContent=still?L('Lancer les animations','Play animations'):L('Arrêter les animations','Stop animations');$('#mo').setAttribute('aria-pressed',still);
 $('#h-mail').href='mailto:'+p.email;$('#h-mail').innerHTML=ico('<rect x="2" y="5" width="26" height="20" rx="4"/><path d="M3 8l12 9L27 8"/>','currentColor')+esc(p.email);
 $('#c-mail').href='mailto:'+p.email;$('#c-mail').textContent=p.email;
 $('#c-dl').innerHTML=(tel.length?`<div><dt>${L('Téléphone','Phone')}</dt><dd>${tel.map(t).join('')}</dd></div>`:'')+(url(p.linkedin)?`<div><dt>LinkedIn</dt><dd><a href="${url(p.linkedin)}" target="_blank" rel="noopener">${L('Voir mon profil','See my profile')}</a></dd></div>`:'');
 const all=seen();$('#sk').innerHTML=Object.entries(CAT).map(([k,c])=>{const n=all.filter(p=>cat(p.cat)===k).length;return`<li><span class="bx" style="--c:${c.c}"><img src="${PIC[c.pic]}" alt=""></span><h3>${L(c.fr,c.en).replace(/e-learning/i,'<span style="white-space:nowrap">$&</span>')}</h3><p>${L(c.dfr,c.den)}</p>${n?`<button data-go="${k}">${n>1?L(`Voir les ${n} projets`,`See the ${n} projects`):L('Voir le projet','See the project')}</button>`:''}</li>`}).join('');
 $('#tools').innerHTML=TOOLS.map(([n,c])=>`<li style="--c:${c}">${n}</li>`).join('');
 $('#way').innerHTML=WAY.map(w=>`<li><span class="ball">${ico(w[4])}</span><h3>${L(w[0],w[1])}</h3><p>${L(w[2],w[3])}</p></li>`).join('');
 $('#xp').innerHTML=XP.map(x=>`<li style="--c:${x[0]}"><h3>${L(x[1],x[2])}</h3><small>${x[3]}, ${L(...x[4])}</small><ul>${x[5].map(b=>`<li>${L(...b)}</li>`).join('')}</ul></li>`).join('');
 $('#ed').innerHTML=ED.map(e=>`<li><h3>${L(e[0],e[1])}</h3><small>${L(e[2],e[3])}, <span style="white-space:nowrap">${e[4]}</span></small></li>`).join('');
 $('#lg').innerHTML=LG.map(l=>`<li><span>${L(l[0],l[1])}</span><i style="--w:${l[3]}%;--c:${l[4]}"></i><span>${L(...l[2])}</span></li>`).join('');
 projects()};
/* Fiche d'un projet. serie : les projets entre lesquels on peut passer. */
let serie=[],clicY=0;
const open=(id,ids)=>{const p=D().projects.find(p=>p.id===id);if(!p)return;if(ids)serie=ids;const im=(p.imgs||[]).map(img).filter(Boolean),d=$('#dlg'),n=serie.indexOf(id),N=serie.length;
 d.innerHTML=`<button class="dx" data-x aria-label="${L('Fermer','Close')}"><svg viewBox="0 0 24 24" width="24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button><div class="gal" tabindex="0">${im.length?im.map((s,i)=>`<img src="${s}" alt="${esc(L(p.title,p.titleEn))}, image ${i+1}">`).join(''):art(p.cat)}</div><div class="dt"><small>${esc([cn(p.cat),p.org,p.year].filter(Boolean).join(', '))}</small><h2 id="dlg-t">${esc(L(p.title,p.titleEn))}</h2><p>${esc(L(p.desc,p.descEn))}</p>${p.demo?`<span class="exb">${L('Projet fictif, créé pour illustrer cette compétence.','Fictional project, created to illustrate this skill.')}</span>`:''}<ul class="tg">${(p.tools||'').split(',').map(t=>t.trim()).filter(Boolean).map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="row">${im.length>1?`<button class="btn o" data-g="-1">${L('Image précédente','Previous image')}</button><button class="btn o" data-g="1">${L('Image suivante','Next image')}</button>`:''}${url(p.link)?`<a class="btn" href="${url(p.link)}" target="_blank" rel="noopener">${L('Ouvrir le projet','Open the project')}</a>`:''}${N>1?`<button class="btn" data-n="${serie[(n+1)%N]}">${L('Projet suivant','Next project')} (${n+1}/${N})</button>`:''}<button class="btn o" data-x>${L('Fermer','Close')}</button></div></div>`;
 /* Dans un cadre très haut (aperçu d'une appli), la fiche s'ouvre près du doigt et non au milieu de la page. */
 const haut=innerHeight>screen.height*1.4;d.style.cssText=haut?`margin:0 auto;top:${Math.max(16,Math.min(innerHeight-screen.height,clicY-screen.height*.35))}px;bottom:auto;max-height:${Math.round(screen.height*.8)}px`:'';
 if(!d.open)try{d.showModal()}catch{d.setAttribute('open','')}
 d.scrollTop=0};
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg'||e.target.closest('[data-x]')){const d=$('#dlg');d.close?d.close():d.removeAttribute('open')}const nx=e.target.closest('[data-n]');if(nx)return open(nx.dataset.n);const g=e.target.closest('[data-g]');if(g){const s=$('.gal');s.scrollBy({left:s.clientWidth*g.dataset.g,behavior:'smooth'})}});
let tt;const toast=(m,act,fn)=>{const t=$('#toast');t.innerHTML='<span></span>'+(act?'<button></button>':'');$('span',t).textContent=m;if(act){$('button',t).textContent=act;$('button',t).onclick=()=>{t.hidden=true;fn()}}t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,act?8000:5000)};
$('#site').addEventListener('click',async e=>{clicY=e.clientY;const b=e.target.closest('button,[data-p]');if(!b)return;
 if(b.dataset.lang){lang=b.dataset.lang;try{localStorage.setItem('lang',lang)}catch{}site()}
 else if('f'in b.dataset){filt=b.dataset.f;projects();$(`#chips [data-f="${filt}"]`)?.focus()}
 else if(b.dataset.go){const l=seen().filter(p=>cat(p.cat)===b.dataset.go).map(p=>p.id);open(l[0],l)}
 else if(b.dataset.p)open(b.dataset.p,seen().filter(p=>!filt||cat(p.cat)===filt).map(p=>p.id));
 else if(b.id==='go-adm')view(true);
 else if(b.id==='more'){const n=$$('.card').length;every=true;projects();$$('.card')[n]?.focus({preventScroll:true})}
 else if(b.id==='mo'){still=!still;try{localStorage.setItem('still',still?'1':'0')}catch{}H.classList.toggle('mv',!still);H.classList.toggle('still',still);$$('#site .wait').forEach(e=>e.classList.remove('wait'));$$('#site .late').forEach(e=>e.classList.add('on'));site();travel()}
 else if(b.id==='copy'){try{await navigator.clipboard.writeText(D().profile.email);toast(L('Adresse copiée','Address copied'))}catch{toast(D().profile.email)}}});

/* ---------- Espace admin ---------- */
const FIELDS=['title','cat','org','year','desc','tools','link','titleEn','descEn'];
const view=on=>{$('#site').hidden=on;$('#adm').hidden=!on;$('#bar').hidden=on||!A.dirty;if(!on&&A.dirty)$('#bar').innerHTML='<span>Aperçu : ces changements ne sont pas encore publiés.</span><button class="btn">Retour à l\'admin</button>';on?adm():(site(),travel());scrollTo({top:0,behavior:'instant'})};
$('#bar').addEventListener('click',e=>e.target.closest('button')&&view(true));
const touch=()=>{A.dirty=true;state()};
const state=()=>{const s=$('#a-st');if(!s)return;s.hidden=!A.dirty;$$('button',s).forEach(b=>b.disabled=A.busy);$('#a-pub').textContent=A.busy?'Publication…':A.art?'Publier':'Télécharger le site à jour'};
const adm=()=>{const n=A.draft.projects.length;$('#ap').innerHTML=`<div class="ah"><h1>Espace admin</h1><button class="btn o" id="a-site">Voir le site</button></div>
<div class="tabs" role="tablist">${[['projets',`Projets (${n})`],['profil','Photo et profil'],['export','Exporter']].map(([k,t])=>`<button role="tab" data-tab="${k}" aria-selected="${A.tab===k}">${t}</button>`).join('')}</div>
<div class="st" id="a-st" hidden><span>Tu as des changements non publiés.</span><button class="btn o" id="a-undo">Tout annuler</button><button class="btn" id="a-pub"></button></div><div id="a-body"></div>`;
 ({projets:A.edit?form:list,profil,export:exp})[A.tab]();state()};
const list=()=>{$('#a-body').innerHTML=`<button class="btn" id="a-add">Ajouter un projet</button><ul style="margin-top:14px">${A.draft.projects.map((p,i,a)=>`<li class="ar ${p.hidden?'off':''}" data-i="${i}"><span class="cov">${cover(p)}</span><div><h3>${esc(p.title)}</h3><small>${esc([CAT[cat(p.cat)].fr,p.org,p.year].filter(Boolean).join(', '))}${p.demo?' (exemple)':''}${p.hidden?' (masqué)':''}</small></div><div class="ab"><button class="sb" data-a="edit">Modifier</button><button class="sb" data-a="hide">${p.hidden?'Afficher':'Masquer'}</button><button class="sb" data-a="up" aria-label="Monter" ${i?'':'disabled'}>↑</button><button class="sb" data-a="down" aria-label="Descendre" ${i<a.length-1?'':'disabled'}>↓</button><button class="sb x" data-a="del">Supprimer</button></div></li>`).join('')||'<li class="hint" style="padding:24px 0">Aucun projet pour le moment. Ajoute le premier.</li>'}</ul>`};
const inp=(id,l,v,x='')=>`<div><label for="f-${id}">${l}</label><input id="f-${id}" value="${esc(v)}" ${x}></div>`;
const area=(id,l,v)=>`<div class="w"><label for="f-${id}">${l}</label><textarea id="f-${id}">${esc(v)}</textarea></div>`;
const drop=(id,t,s,m='')=>`<input class="vh" type="file" id="${id}" accept="image/*" ${m}><label class="drop" for="${id}" data-drop="${id}"><span>${t}</span><small>${s}</small></label>`;
const form=()=>{const p=A.edit;$('#a-body').innerHTML=`<form class="fm" id="a-form" novalidate><h2 class="w">${p.id?'Modifier le projet':'Nouveau projet'}</h2>
${inp('title','Titre du projet',p.title,'placeholder="Ex. : Module sécurité au travail"')}<div><label for="f-cat">Catégorie</label><select id="f-cat">${Object.entries(CAT).map(([k,c])=>`<option value="${k}" ${k===cat(p.cat)?'selected':''}>${c.fr}</option>`).join('')}</select></div>
${inp('org','Entreprise ou client <em>(facultatif)</em>',p.org)}${inp('year','Année <em>(facultatif)</em>',p.year,'placeholder="Ex. : 2026"')}
${area('desc','Description',p.desc)}
<div class="w">${drop('f-imgs','Ajouter des images','Glisse tes captures ici ou clique pour les choisir (JPG, PNG, WebP). La première sert de couverture.','multiple')}<ul class="th" id="a-th"></ul></div>
${inp('tools','Outils <em>(séparés par des virgules)</em>',p.tools,'placeholder="Storyline 360, H5P"')}${inp('link','Lien vers le projet <em>(facultatif)</em>',p.link,'type="url" inputmode="url" placeholder="https://"')}
<details class="w" ${p.titleEn||p.descEn?'open':''}><summary>Version anglaise (facultatif)</summary><div>${inp('titleEn','Titre en anglais',p.titleEn)}${area('descEn','Description en anglais',p.descEn)}</div></details>
<div class="w"><label class="chk" for="f-demo"><input type="checkbox" id="f-demo" ${p.demo?'checked':''}> Projet fictif : afficher l'étiquette « Exemple »</label></div>
<p class="err w" id="a-err" role="alert" hidden></p>
<div class="row w"><button class="btn" value="pub">${A.art?'Enregistrer et publier':'Enregistrer et télécharger'}</button><button class="btn o" value="save">Enregistrer sans publier</button><button class="btn o" type="button" id="a-cancel">Annuler</button></div></form>`;thumbs()};
const thumbs=()=>{const t=$('#a-th');if(t)t.innerHTML=A.edit.imgs.map((s,i)=>`<li><img src="${img(s)}" alt="Image ${i+1}"><div>${i?`<button type="button" class="sb" data-c="${i}">Couverture</button>`:'<button type="button" class="sb" disabled>Couverture</button>'}<button type="button" class="sb x" data-r="${i}">Retirer</button></div></li>`).join('')};
const read=()=>{if(A.edit&&$('#a-form')){FIELDS.forEach(k=>A.edit[k]=$('#f-'+k).value.trim());A.edit.demo=$('#f-demo').checked}};
const PF=[['email','E-mail','type="email"'],['linkedin','Lien LinkedIn <em>(facultatif)</em>','type="url" placeholder="https://www.linkedin.com/in/…"']];
const profil=()=>{const p=A.draft.profile;$('#a-body').innerHTML=`<div class="ph"><div class="me ${p.cut?'':'full'}" id="a-me">${me(p)}</div><div>${drop('p-photo','Changer ma photo','Glisse une photo ici ou clique pour la choisir (JPG, PNG, WebP).')}<p class="hint" style="margin-top:14px">Une photo normale remplit la forme bleue. Une photo détourée (PNG à fond transparent) dépasse de la forme, comme sur le modèle.</p></div></div>
<div class="fm">${PF.map(([k,l,x])=>inp(k,l,p[k],(x||'')+` data-pf="${k}"`)).join('')}${inp('ph','Téléphones <em>(séparés par des virgules)</em>',(p.phones||[]).join(', '),'data-pf="phones"')}
<div class="w"><label for="f-intro">Présentation en français</label><textarea id="f-intro" data-pf="intro">${esc(p.intro)}</textarea></div><div class="w"><label for="f-introEn">Présentation en anglais</label><textarea id="f-introEn" data-pf="introEn">${esc(p.introEn)}</textarea></div></div>`};
const exp=()=>{$('#a-body').innerHTML=`<h2>Une copie du site dans un seul fichier</h2><p class="hint" style="margin:14px 0 20px">Le fichier .html contient tout : textes, photo et projets. Tu peux le déposer chez l'hébergeur de ton choix. Pour le modifier plus tard, ouvre ce fichier sur ton ordinateur en ajoutant #admin à la fin de son adresse, puis télécharge la version à jour.</p><button class="btn" id="a-dl">Télécharger le site</button>`};
const save=async html=>{const f='portfolio-rayan-chobti.html';if(A.dl){await A.dl.save({filename:f,data:new Blob([html],{type:'text/html'})});return}
 if(self.claude)throw 0;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=f;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)};
const dl=async()=>{try{await save(build({...A.draft,rev:A.dirty?Date.now():DATA.rev}));return true}catch(e){toast('Le téléchargement n\'a pas eu lieu.');return false}};
const publish=async()=>{if(A.busy)return;const next=clone(A.draft);next.rev=Date.now();const html=build(next);
 if(html.length>15e6){toast('Le site est trop lourd. Retire quelques images avant de publier.');return}
 if(!A.art){if(await dl()){DATA=next;A.draft=clone(next);A.dirty=false;adm();toast('Fichier téléchargé. Remplace l\'ancien par celui-ci.')}return}
 A.busy=true;state();try{sessionStorage.setItem('pf-stash',JSON.stringify(next))}catch{}
 try{await A.art.publish(html);DATA=next;A.draft=clone(next);A.dirty=false;A.busy=false;adm();toast('C\'est publié.')}
 catch(e){A.busy=false;state();if(e?.code!=='conflict')try{sessionStorage.removeItem('pf-stash')}catch{}
  toast({not_writer:'Seul le propriétaire du site peut publier.',not_granted:'Seul le propriétaire du site peut publier.',too_large:'Le site est trop lourd. Retire quelques images.',rate_limited:'Trop de publications d\'affilée. Attends une minute puis réessaie.',conflict:'Une version plus récente existe. La page se recharge, tes changements sont gardés.'}[e?.code]||'La publication a échoué. Tes changements sont toujours ici, réessaie.')}};
/* Réduit une image et repère un fond transparent. */
const shrink=async(file,max,cut)=>{const u=URL.createObjectURL(file),im=new Image();im.src=u;try{await im.decode()}finally{URL.revokeObjectURL(u)}
 let w=im.naturalWidth,h=im.naturalHeight,x=0,y=0,al=false;if(cut){const c=document.createElement('canvas'),s=160/Math.max(w,h),cw=c.width=Math.max(1,w*s|0),ch=c.height=Math.max(1,h*s|0),g=c.getContext('2d');g.drawImage(im,0,0,cw,ch);const a=g.getImageData(0,0,cw,ch).data;let n=0,x0=cw,x1=0,y0=ch,y1=0;for(let j=0;j<ch;j++)for(let i=0;i<cw;i++)if(a[(j*cw+i)*4+3]<30)n++;else{x0=Math.min(x0,i);x1=Math.max(x1,i+1);y0=Math.min(y0,j);y1=Math.max(y1,j+1)}
  if(n>cw*ch*.08&&x1>x0){al=true;x=x0*w/cw;y=y0*h/ch;w=(x1-x0)*w/cw;h=(y1-y0)*h/ch}}
 const r=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*r);c.height=Math.round(h*r);const g=c.getContext('2d');if(!cut){g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}g.drawImage(im,x,y,w,h,0,0,c.width,c.height);
 let s=c.toDataURL('image/webp',.84);if(!s.startsWith('data:image/webp'))s=al?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.84);return{s,al}};
const take=async(id,files)=>{for(const f of files){let r;try{r=await shrink(f,id==='p-photo'?900:1400,id==='p-photo')}catch{toast(`« ${f.name} » ne s'ouvre pas ici. Essaie en JPG ou en PNG.`);continue}
 if(id==='p-photo'){Object.assign(A.draft.profile,{photo:r.s,cut:r.al});touch();if($('#a-me')){$('#a-me').innerHTML=me(A.draft.profile);$('#a-me').classList.toggle('full',!r.al)}}
 else if(A.edit){A.edit.imgs.push(r.s);thumbs()}}};
const ad=$('#adm');
ad.addEventListener('change',e=>{if(e.target.type==='file'){take(e.target.id,[...e.target.files]);e.target.value=''}});
ad.addEventListener('input',e=>{const k=e.target.dataset.pf;if(!k)return;const v=e.target.value;A.draft.profile[k]=k==='phones'?v.split(',').map(s=>s.trim()).filter(Boolean):v.trim();touch()});
for(const t of['dragover','dragleave','drop'])ad.addEventListener(t,e=>{const z=e.target.closest?.('[data-drop]');e.preventDefault();if(!z)return;z.classList.toggle('on',t==='dragover');if(t==='drop')take(z.dataset.drop,[...e.dataTransfer.files].filter(f=>f.type.startsWith('image/')))});
ad.addEventListener('submit',e=>{e.preventDefault();read();const p=A.edit,er=$('#a-err'),bad=(m,id)=>{er.textContent=m;er.hidden=false;$(id).focus()};
 if(!p.title)return bad('Donne un titre au projet.','#f-title');if(p.link&&!url(p.link))return bad('Le lien doit commencer par https://','#f-link');
 const i=A.draft.projects.findIndex(q=>q.id===p.id);if(i<0){p.id='p'+Date.now().toString(36);A.draft.projects.unshift(p)}else A.draft.projects[i]=p;
 A.edit=null;A.dirty=true;adm();scrollTo(0,0);if(e.submitter?.value==='pub')publish();else toast('Projet enregistré, pas encore publié.')});
ad.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const P=A.draft.projects;
 if(b.dataset.tab){read();A.tab=b.dataset.tab;adm();$(`[data-tab=${A.tab}]`).focus()}
 else if(b.id==='a-site'){read();view(false)}else if(b.id==='a-pub')publish();else if(b.id==='a-dl')dl();
 else if(b.id==='a-undo'){const old=A.draft;A.draft=clone(DATA);A.dirty=false;A.edit=null;adm();toast('Changements annulés','Rétablir',()=>{A.draft=old;A.dirty=true;adm()})}
 else if(b.id==='a-add'){A.edit={id:'',cat:'elearning',imgs:[]};FIELDS.forEach(k=>A.edit[k]??='');form();$('#f-title').focus()}
 else if(b.id==='a-cancel'){A.edit=null;list()}
 else if(b.dataset.r){A.edit.imgs.splice(+b.dataset.r,1);thumbs()}else if(b.dataset.c){A.edit.imgs.unshift(...A.edit.imgs.splice(+b.dataset.c,1));thumbs()}
 else if(b.dataset.a){const i=+b.closest('li').dataset.i,p=P[i],a=b.dataset.a;if(a==='edit'){A.edit={...clone(p),imgs:[...(p.imgs||[])]};form();scrollTo(0,0);return}
  if(a==='hide')p.hidden=!p.hidden;if(a==='up')P.splice(i-1,0,P.splice(i,1)[0]);if(a==='down')P.splice(i+1,0,P.splice(i,1)[0]);
  if(a==='del'){P.splice(i,1);toast('Projet supprimé','Annuler',()=>{A.draft.projects.splice(i,0,p);A.dirty=true;adm()})}
  A.dirty=true;adm()}});

/* ---------- Démarrage ---------- */
site();look();
const hash=()=>{if(location.hash==='#admin'&&A.can)view(true);else if(!$('#adm').hidden&&location.hash!=='#admin')view(false)};
addEventListener('hashchange',hash);
const back=(d,edit,tab)=>{if(!d?.projects||!d.profile)return;A.draft=d;A.dirty=true;A.edit=edit||null;A.tab=tab||'projets'};
let st;try{st=JSON.parse(sessionStorage.getItem('pf-stash'));sessionStorage.removeItem('pf-stash')}catch{}
let resume=null;if(st)resume=st.rev===DATA.rev?'ok':(back(st),'draft');
const h=self.claude?.hot;h?.snapshot?.(()=>{if($('#adm').hidden&&!A.dirty)return{};read();return A.busy?{}:{adm:!$('#adm').hidden,draft:A.dirty?A.draft:null,edit:A.edit,tab:A.tab}});
h?.ready?.(d=>{if(resume||!d?.adm&&!d?.draft)return;if(d.draft)back(d.draft,d.edit,d.tab);else{A.edit=d.edit||null;A.tab=d.tab||'projets'}resume='hot';if(A.can&&d.adm)view(true)});
const allow=()=>{A.can=true;$('#go-adm').hidden=false;if(resume){view(true);if(resume==='ok')toast('C\'est publié.');if(resume==='draft')toast('Tes changements ont été gardés. Vérifie puis publie.')}else hash()};
if(!self.claude?.use){A.can=location.protocol==='file:';if(A.can&&location.hash==='#admin')view(true)}
else (async()=>{claude.use('downloads').then(d=>A.dl=d).catch(()=>{});const[a,u]=await Promise.all([claude.use('artifact'),claude.use('user')].map(p=>p.catch(()=>null)));A.art=a;if(!a)return;let ok=true;try{if(u)ok=await u.canEdit()}catch{}if(ok!==false)allow()})();
}
