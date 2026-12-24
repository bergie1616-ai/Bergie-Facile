"use strict";
const I={
 gallery:'<rect x="16" y="18" width="64" height="61" rx="10" fill="#d3e9ff" stroke="#124ca9" stroke-width="4"/><circle cx="62" cy="36" r="9" fill="#f0b821"/><path d="M19 73 39 46l13 16 10-9 15 20Z" fill="#078579"/>',
 photo:'<rect x="11" y="17" width="74" height="62" rx="9" fill="#c6e4ff" stroke="#124ca9" stroke-width="4"/><circle cx="61" cy="34" r="9" fill="#f0bb23"/><path d="M15 73 38 43l14 19 11-10 17 21Z" fill="#078579"/>',
 video:'<rect x="10" y="24" width="60" height="50" rx="10" fill="#127dce"/><path d="m69 41 17-13v43L69 58Z" fill="#124ca9"/><circle cx="39" cy="42" r="10" fill="white"/><path d="M22 66q17-20 34 0" fill="white"/>',
 wifi:'<g stroke="#076acc" stroke-width="11" stroke-linecap="round" fill="none"><path d="M9 34q39-34 78 0"/><path d="M23 49q25-23 50 0"/><path d="M37 63q11-10 22 0"/></g><circle cx="48" cy="78" r="6" fill="#076acc"/>',
 phone:'<rect x="25" y="7" width="47" height="82" rx="10" fill="#10264d"/><rect x="30" y="16" width="37" height="63" rx="5" fill="#c7e5ff"/><rect x="36" y="30" width="25" height="30" rx="7" fill="#078579"/><path d="M41 39q-2 14 13 16l4-6-8-4-4 4-4-5 4-5Z" fill="white"/>',
 tv:'<rect x="7" y="14" width="82" height="61" rx="8" fill="#10264d"/><rect x="13" y="20" width="70" height="49" rx="4" fill="#127dce"/><path d="m37 31 25 13-25 13Z" fill="white"/><path d="M48 75v10m-17 0h34" stroke="#10264d" stroke-width="6" stroke-linecap="round"/>',
 shield:'<path d="M48 5 84 20v23q0 30-36 48Q12 73 12 43V20Z" fill="#078579"/><rect x="31" y="38" width="34" height="30" rx="5" fill="white"/><path d="M37 38v-8a11 11 0 0 1 22 0v8" fill="none" stroke="white" stroke-width="6"/><circle cx="48" cy="50" r="4" fill="#078579"/>',
 settings:'<path d="m40 8 16 0 3 12 7 4 12-4 8 14-9 9v10l9 9-8 14-12-4-7 4-3 12H40l-3-12-7-4-12 4-8-14 9-9V43l-9-9 8-14 12 4 7-4Z" fill="#124ca9"/><circle cx="48" cy="48" r="18" fill="white"/>',
 share:'<g stroke="#124ca9" stroke-width="6" fill="none"><path d="m25 48 44-23M25 48l44 24"/></g><g fill="#078579"><circle cx="23" cy="48" r="13"/><circle cx="72" cy="23" r="13"/><circle cx="72" cy="73" r="13"/></g>',
 shareApple:'<path d="M34 35H20v49h56V35H62M48 63V10m-17 17 17-17 17 17" stroke="#124ca9" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>',
 message:'<path d="M7 17q0-8 8-8h66q8 0 8 8v48q0 8-8 8H36L16 88V73h-1q-8 0-8-8Z" fill="#078579"/><g fill="white"><circle cx="28" cy="42" r="5"/><circle cx="48" cy="42" r="5"/><circle cx="68" cy="42" r="5"/></g>',
 send:'<path d="M8 15 88 44 12 84 26 52Z" fill="#124ca9"/><path d="M26 52 88 44" stroke="white" stroke-width="5"/>',
 folder:'<path d="M8 23h32l10 11h38v47H8Z" fill="#edbd37" stroke="#926711" stroke-width="3"/><path d="M8 44h80l-8 37H8Z" fill="#ffda65"/>',
 mail:'<rect x="8" y="20" width="80" height="56" rx="9" fill="#124ca9"/><path d="m12 25 36 29 36-29" stroke="white" stroke-width="5" fill="none"/>',
 attach:'<path d="M31 53 57 27a13 13 0 0 1 18 18L43 77a23 23 0 0 1-33-33L48 6a17 17 0 0 1 24 24L39 63a7 7 0 0 1-10-10l26-26" transform="translate(6 7) scale(.9)" fill="none" stroke="#124ca9" stroke-width="7" stroke-linecap="round"/>',
 network:'<rect x="8" y="10" width="80" height="76" rx="9" fill="white" stroke="#124ca9" stroke-width="4"/><rect x="13" y="18" width="70" height="20" rx="4" fill="#b8e2ff"/><path d="m20 27 6 5 10-11" stroke="#078579" stroke-width="4" fill="none"/><g stroke="#9fb4ca" stroke-width="4" stroke-linecap="round"><path d="M45 28h25M21 50h49M21 67h49"/></g>',
 lock:'<rect x="18" y="38" width="60" height="48" rx="10" fill="#124ca9"/><path d="M29 38V25a19 19 0 0 1 38 0v13" fill="none" stroke="#124ca9" stroke-width="8"/><circle cx="48" cy="56" r="7" fill="#fff"/><path d="M48 57v12" stroke="white" stroke-width="5"/>',
 check:'<circle cx="48" cy="48" r="40" fill="#078579"/><path d="m26 48 15 15 29-35" stroke="white" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 person:'<circle cx="48" cy="30" r="20" fill="#127dce"/><path d="M12 83a36 36 0 0 1 72 0Z" fill="#124ca9"/>',
 end:'<circle cx="48" cy="48" r="43" fill="#bd2c39"/><path d="M20 49q28-34 56 0l-6 14-12-5-1-12q-10-8-18 0l-1 12-12 5Z" fill="white"/>',
 browser:'<rect x="6" y="10" width="84" height="76" rx="9" fill="white" stroke="#124ca9" stroke-width="5"/><path d="M7 29h82" stroke="#124ca9" stroke-width="4"/><circle cx="17" cy="20" r="3" fill="#078579"/><circle cx="27" cy="20" r="3" fill="#078579"/><circle cx="48" cy="56" r="22" fill="none" stroke="#127dce" stroke-width="4"/><ellipse cx="48" cy="56" rx="10" ry="22" fill="none" stroke="#127dce" stroke-width="4"/><path d="M26 56h44" stroke="#127dce" stroke-width="4"/>',
 text:'<path d="m10 79 24-62h10l24 62H55l-5-15H28l-6 15Zm23-27h13l-7-23Z" fill="#124ca9"/><text x="63" y="78" fill="#078579" font-family="sans-serif" font-size="39" font-weight="bold">a</text>',
 slider:'<path d="M10 50h76" stroke="#124ca9" stroke-width="7" stroke-linecap="round"/><circle cx="65" cy="50" r="13" fill="#078579" stroke="#fff" stroke-width="3"/><text x="8" y="26" font-size="18" fill="#10264d" font-weight="bold">A</text><text x="65" y="26" font-size="29" fill="#10264d" font-weight="bold">A</text>',
 remote:'<rect x="31" y="5" width="34" height="86" rx="10" fill="#10264d"/><circle cx="48" cy="19" r="6" fill="#e25051"/><circle cx="48" cy="42" r="12" fill="#dbe9fc"/><circle cx="48" cy="42" r="5" fill="#124ca9"/><path d="M41 64h14M41 75h14" stroke="white" stroke-width="4" stroke-linecap="round"/>',
 input:'<rect x="31" y="14" width="53" height="68" rx="7" stroke="#124ca9" stroke-width="7" fill="none"/><path d="M7 48h52M41 29l18 19-18 19" stroke="#078579" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
 warning:'<path d="M48 8 91 84H5Z" fill="#f7c240" stroke="#865500" stroke-width="3" stroke-linejoin="round"/><path d="M48 35v23" stroke="#10264d" stroke-width="9" stroke-linecap="round"/><circle cx="48" cy="70" r="5" fill="#10264d"/>'
};
I.flower='<g opacity=".95"><ellipse cx="48" cy="24" rx="12" ry="23" fill="#ef4d54"/><ellipse cx="65" cy="31" rx="12" ry="23" transform="rotate(45 65 31)" fill="#ff9b28"/><ellipse cx="72" cy="48" rx="23" ry="12" fill="#f8d83b"/><ellipse cx="65" cy="65" rx="12" ry="23" transform="rotate(135 65 65)" fill="#65ba55"/><ellipse cx="48" cy="72" rx="12" ry="23" fill="#2da6ef"/><ellipse cx="31" cy="65" rx="12" ry="23" transform="rotate(45 31 65)" fill="#5a6ce4"/><ellipse cx="24" cy="48" rx="23" ry="12" fill="#a963db"/><ellipse cx="31" cy="31" rx="12" ry="23" transform="rotate(135 31 31)" fill="#ea5aa7"/></g><circle cx="48" cy="48" r="10" fill="#fff"/>';
I.pinwheel='<path d="M48 48H9a20 20 0 0 1 39 0Z" fill="#4285f4"/><path d="M48 48V9a20 20 0 0 1 0 39Z" fill="#ea4335"/><path d="M48 48h39a20 20 0 0 1-39 0Z" fill="#fbbc05"/><path d="M48 48v39a20 20 0 0 1 0-39Z" fill="#34a853"/>';
I.videoGreen='<rect x="7" y="10" width="82" height="76" rx="16" fill="#078579"/><rect x="22" y="31" width="37" height="34" rx="7" fill="white"/><path d="m59 41 16-10v34L59 55Z" fill="white"/>';
I.mic='<rect x="35" y="7" width="26" height="50" rx="13" fill="#124ca9"/><path d="M24 43v8a24 24 0 0 0 48 0v-8M48 75v14m-16 0h32" stroke="#124ca9" stroke-width="6" fill="none" stroke-linecap="round"/>';
I.search='<circle cx="39" cy="39" r="25" stroke="#124ca9" stroke-width="8" fill="none"/><path d="m57 57 26 26" stroke="#124ca9" stroke-width="10" stroke-linecap="round"/>';
I.windows='<g fill="#0879d1"><rect x="8" y="8" width="37" height="37"/><rect x="51" y="8" width="37" height="37"/><rect x="8" y="51" width="37" height="37"/><rect x="51" y="51" width="37" height="37"/></g>';
I.apple='<path d="M48 29c-16-16-36-3-36 22 0 18 12 37 25 37 5 0 8-3 11-3s6 3 11 3c12 0 19-15 24-28-15-7-18-27-4-36-10-5-20-4-31 5Zm2-17c2-8 9-12 18-12-1 10-7 17-18 18Z" fill="#10264d"/>';
I.power='<circle cx="48" cy="50" r="33" stroke="#124ca9" stroke-width="8" fill="none" stroke-dasharray="174 35" transform="rotate(-70 48 50)"/><path d="M48 8v38" stroke="#124ca9" stroke-width="9" stroke-linecap="round"/>';
const svg=k=>'<svg viewBox="0 0 96 96" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+(I[k]||I.check)+'</svg>';
const devices=[['android','Android','📱'],['iphone','iPhone','📱'],['ipad','iPad','📱'],['windows','Windows','💻'],['mac','Mac','🖥️']];
const categories=[
 ['photo','photo','Envoyer une photo','Send a photo','Partager avec un proche','Share with someone you know'],
 ['call','video','Faire un appel vidéo','Make a video call','Voir et parler à un proche','See and talk to a loved one'],
 ['wifi','wifi','Se connecter au Wi-Fi','Connect to Wi-Fi','Retrouver Internet','Get connected'],
 ['text','text','Agrandir le texte','Make text bigger','Lire plus confortablement','Read more comfortably'],
 ['tv','tv','Ma télévision','My television','Retrouver la bonne image','Find the right TV input'],
 ['scam','shield','Éviter les arnaques','Avoid scams','Se protéger en ligne','Stay safer online']
];
const el=id=>document.getElementById(id);
function get(k,d){try{return localStorage.getItem('bergie_facile_'+k)||d}catch{return d}}
function put(k,v){try{localStorage.setItem('bergie_facile_'+k,v)}catch{}}
function guess(){const u=navigator.userAgent;return /Android/i.test(u)?'android':/iPad/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'ipad':/iPhone/i.test(u)?'iphone':/Windows/i.test(u)?'windows':/Macintosh/i.test(u)?'mac':'android'}
let lang=get('lang',navigator.language?.startsWith('en')?'en':'fr');if(!['fr','en'].includes(lang))lang='fr';
let device=get('device',guess());if(!devices.some(d=>d[0]===device))device='android';
let size=Math.max(18,Math.min(28,Number(get('size',20))||20));
let completed={};try{completed=JSON.parse(get('complete','{}'))||{}}catch{}
let active=null,step=0,showHelp=false,finished=false;
let resume=null;try{const x=JSON.parse(get('progress_v11','null'));if(x&&devices.some(d=>d[0]===x.device)&&categories.some(c=>c[0]===x.id)&&Number.isInteger(x.step)&&x.step>=0){const p=['iphone','ipad'].includes(x.device)?'apple':x.device;const g=G[x.id+'-'+p]||G[x.id+'-all'];if(g&&x.step<g.steps.length)resume=x}}catch{}
function saveProgress(){if(active&&!finished){resume={id:active,device,step};put('progress_v11',JSON.stringify(resume))}}
function clearProgress(){resume=null;put('progress_v11','null')}
const t=(fr,en)=>lang==='fr'?fr:en;
const dname=()=>devices.find(d=>d[0]===device)[1];
const platform=()=>['iphone','ipad'].includes(device)?'apple':device;
const data=id=>G[id+'-'+platform()]||G[id+'-all'];
const cat=id=>categories.find(c=>c[0]===id);
const titleOf=c=>t(c[2],c[3]);
const key=id=>id+'-'+device;
const names={
 gallery:['Photos / Galerie','Photos / Gallery'],photo:['Photo','Photo'],video:['Caméra','Camera'],wifi:['Wi-Fi','Wi-Fi'],phone:['Téléphone','Phone'],tv:['Écran HDMI','HDMI screen'],shield:['Protection','Protection'],settings:['Paramètres / Réglages','Settings'],share:['Partager','Share'],shareApple:['Partager','Share'],message:['Messages','Messages'],send:['Envoyer','Send'],folder:['Dossier Images','Pictures folder'],mail:['Courriel','Email'],attach:['Joindre un fichier','Attach a file'],network:['Réseaux Wi-Fi','Wi-Fi networks'],lock:['Mot de passe','Password'],check:['Vérification','Check'],person:['Contact','Contact'],end:['Raccrocher','Hang up'],browser:['Navigateur','Browser'],text:['Taille du texte','Text size'],slider:['Curseur','Slider'],remote:['Télécommande','Remote'],input:['Source / Input','Source / Input'],warning:['Attention','Caution']
};
const iconLabel=k=>t(...(names[k]||names.check));
function chrome(){
 document.documentElement.lang=lang;document.title=t('Bergie Facile | La technologie, un pas à la fois','Bergie Facile | Technology, one step at a time');document.documentElement.style.fontSize=size+'px';
 el('fr').setAttribute('aria-pressed',String(lang==='fr'));el('en').setAttribute('aria-pressed',String(lang==='en'));el('plus').disabled=size>=28;el('minus').disabled=size<=18;
 el('skip').textContent=t('Aller au contenu','Skip to content');el('home').setAttribute('aria-label',t('Bergie Facile – Accueil','Bergie Facile – Home'));
 el('sizegroup').setAttribute('aria-label',t('Taille du texte','Text size'));el('plus').setAttribute('aria-label',t('Agrandir le texte','Increase text size'));el('minus').setAttribute('aria-label',t('Réduire le texte','Decrease text size'));
 el('footer').innerHTML=t('<p>Gratuit · À votre rythme · Aucun compte requis dans l’outil</p><p>Les préférences et votre progression sont conservées sur cet appareil. Bergie Facile n’accède pas à vos photos ni à vos mots de passe.</p>','<p>Free · At your pace · No account required by the tool</p><p>Preferences and your progress are stored on this device. Bergie Facile does not access your pictures or passwords.</p>');
}
function home(focus=false){
 saveProgress();active=null;step=0;finished=false;showHelp=false;
 const resumeCard=resume?'<section class="resume-card"><div><strong>'+t('Reprendre là où vous étiez','Continue where you left off')+'</strong><p>'+titleOf(cat(resume.id))+' · '+devices.find(d=>d[0]===resume.device)[1]+' · '+t('Étape ','Step ')+(resume.step+1)+'</p></div><button class="primary" data-act="resume">'+t('Reprendre mon guide','Resume my guide')+'</button></section>':'';
 el('main').innerHTML='<section class="intro"><h1>'+t('Comment puis-je vous aider ?','How can I help you?')+'</h1><p>'+t('La technologie, un petit geste à la fois.','Technology, one small step at a time.')+'</p></section>'+resumeCard+'<section class="devicebox" aria-labelledby="device-label"><label id="device-label">'+t('Quel appareil voulez-vous apprendre à utiliser ?','Which device do you want to learn to use?')+'</label><p class="device-note">'+t('Choisissez une case, puis ce que vous voulez faire.','Choose one device, then what you want to do.')+'</p><div class="devicebuttons" role="group" aria-labelledby="device-label">'+devices.map(d=>'<button data-device="'+d[0]+'" aria-pressed="'+(device===d[0])+'"><span class="dicon" aria-hidden="true">'+d[2]+'</span>'+d[1]+'</button>').join('')+'</div></section><h2 class="sectiontitle">'+t('Que voulez-vous faire ?','What would you like to do?')+'</h2><section class="grid" aria-label="'+t('Guides pratiques','Practical guides')+'">'+categories.map(c=>'<button class="tile" data-guide="'+c[0]+'">'+svg(c[1])+'<span class="tilecopy"><span>'+titleOf(c)+'</span><span class="small">'+t(c[4],c[5])+'</span>'+(completed[key(c[0])]===true?'<span class="checked">'+t('✓ Déjà terminé','✓ Completed')+'</span>':'')+'</span></button>').join('')+'</section><p class="safe">'+t('✓ Gratuit · Sans pression · À votre rythme','✓ Free · No pressure · At your pace')+'</p>';
 if(focus){el('main').focus();window.scrollTo(0,0)}
}
function howToReturn(){
 const texts={
 android:B('Sur Android : touchez le bouton Applications récentes (carré ou trois traits en bas). Si vous n’avez pas ces boutons, partez du bord inférieur et glissez vers le haut en gardant le doigt un instant. Choisissez ensuite votre navigateur (Chrome, par exemple).','On Android: tap Recent apps (square or three lines at the bottom). If you do not have these buttons, slide up from the bottom edge and pause briefly. Then choose your browser (Chrome, for example).'),
 iphone:B('Sur iPhone : partez du bord inférieur, glissez vers le haut et faites une petite pause. Si votre iPhone a un bouton rond Accueil, appuyez deux fois dessus. Retrouvez Safari ou Chrome dans les applications ouvertes.','On iPhone: slide up from the bottom edge and pause briefly. If your iPhone has a round Home button, press it twice. Find Safari or Chrome among the open apps.'),
 ipad:B('Sur iPad : partez du bas de l’écran et glissez vers le haut en faisant une pause. Si vous avez un bouton rond Accueil, appuyez deux fois dessus. Retrouvez Safari ou Chrome.','On iPad: slide up from the bottom edge and pause. If your iPad has a round Home button, press it twice. Find Safari or Chrome.'),
 windows:B('Sur Windows : maintenez Alt et appuyez sur Tab pour retrouver la fenêtre de votre navigateur. Vous pouvez aussi cliquer sur Chrome ou Edge dans la barre du bas.','On Windows: hold Alt and press Tab to find your browser window. You can also click Chrome or Edge in the taskbar.'),
 mac:B('Sur Mac : maintenez Commande (⌘), puis appuyez sur Tab pour retrouver votre navigateur, ou cliquez sur Safari ou Chrome dans la barre d’applications.','On Mac: hold Command (⌘), then press Tab to find your browser, or click Safari or Chrome in the Dock.')
 };
 return '<details class="return-help"><summary>'+t('Comment revenir à Bergie Facile ?','How do I return to Bergie Facile?')+'</summary><p>'+texts[device][lang]+'</p><p>'+t('Si vous rouvrez le site plus tard, utilisez « Reprendre mon guide ».','If you reopen the site later, use Resume my guide.')+'</p></details>';
}
function guide(focus=true){
 const c=cat(active),g=data(active),s=g.steps[step],copy=s[lang],length=g.steps.length;saveProgress();
 let top='<section class="guide"><div class="toolbar"><button data-act="home">'+t('⌂ Accueil','⌂ Home')+'</button><span class="pill">'+(active==='tv'?t('Télévision','Television'):active==='scam'?t('Tous les appareils','All devices'):dname())+'</span></div><div class="guideheader">'+svg(c[1])+'<h2>'+titleOf(c)+'</h2></div>';
 let source=g.source?'<details class="source"><summary>'+t('Aide officielle et détails','Official help and details')+'</summary><p><a href="'+g.source+'" target="_blank" rel="noopener noreferrer">'+t('Ouvrir la documentation officielle (nouvel onglet)','Open official documentation (new tab)')+'</a></p></details>':'<p class="source">'+t('Les commandes varient selon votre téléviseur. Consultez le manuel de votre modèle.','Controls vary by TV model. Consult your model’s manual.')+'</p>';
 if(active==='scam') source+='<p class="source"><a href="https://antifraudcentre-centreantifraude.ca/" target="_blank" rel="noopener noreferrer">'+t('Aide au Canada','Help in Canada')+'</a> · <a href="https://www.cybermalveillance.gouv.fr/" target="_blank" rel="noopener noreferrer">'+t('Aide en France','Help in France')+'</a></p>';
 if(finished){el('main').innerHTML=top+'<div class="card"><div class="success" aria-hidden="true">✓</div><h1 class="instruction" id="step-title" tabindex="-1">'+t('Bravo, vous avez terminé !','Well done! You finished!')+'</h1><p class="detail">'+t('Vous pouvez refaire le guide à tout moment.','You can repeat this guide whenever you like.')+'</p><div class="actions"><button class="primary" data-act="home">'+t('Retour à l’accueil','Back to home')+'</button><button data-act="restart">'+t('Refaire le guide','Repeat guide')+'</button></div></div>'+source+'</section>'}
 else{
 el('main').innerHTML=top+'<article class="card"><p class="stepnumber">'+t('Étape '+(step+1)+' sur '+length,'Step '+(step+1)+' of '+length)+'</p><div class="progress" role="progressbar" aria-label="'+t('Progression','Progress')+'" aria-valuemin="0" aria-valuenow="'+(step+1)+'" aria-valuemax="'+length+'">'+g.steps.map((_,n)=>'<span class="'+(n<=step?'done':'')+'"></span>').join('')+'</div><h1 class="instruction" id="step-title" tabindex="-1">'+copy[0]+'</h1><p class="detail">'+copy[1]+'</p>'+visual(s)+'<div class="expected"><strong>'+t('Je peux passer à la suite quand…','I can continue when…')+'</strong><p>'+copy[3]+'</p></div>'+(showHelp?'<aside class="help" id="step-help" tabindex="-1"><strong>'+t('Essayons autrement','Try this instead')+'</strong><p>'+copy[2]+'</p></aside>':'')+'<div class="actions"><button class="primary" data-act="next">'+t('✓ J’ai réussi, continuer','✓ I did it, continue')+'</button><button data-act="help" aria-expanded="'+showHelp+'">'+(showHelp?t('Masquer l’aide','Hide help'):t('Je ne trouve pas','I can’t find it'))+'</button>'+(step>0?'<button data-act="back">'+t('Étape précédente','Previous step')+'</button>':'')+'</div><p class="return-note">'+t('Vous pouvez quitter cette page et revenir : votre étape est gardée sur cet appareil.','You can leave this page and return: your step is saved on this device.')+'</p>'+howToReturn()+'</article>'+source+'</section>';
 }
 if(focus){el('step-title').focus();window.scrollTo(0,0)}
}
function render(focus=false){chrome();active?guide(focus):home(focus)}
function chooseGuide(id){if(!cat(id)||!data(id))return;active=id;step=(resume&&resume.id===id&&resume.device===device)?resume.step:0;finished=false;showHelp=false;render(true)}
el('fr').onclick=()=>{lang='fr';put('lang',lang);render(false)};
el('en').onclick=()=>{lang='en';put('lang',lang);render(false)};
el('plus').onclick=()=>{size=Math.min(28,size+2);put('size',size);chrome()};
el('minus').onclick=()=>{size=Math.max(18,size-2);put('size',size);chrome()};
el('home').onclick=()=>{home(true);chrome()};
el('main').addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 if(b.dataset.device){device=b.dataset.device;put('device',device);render(false);document.querySelector('[data-device="'+device+'"]')?.focus();return}
 if(b.dataset.guide){chooseGuide(b.dataset.guide);return}
 switch(b.dataset.act){
 case 'home':home(true);chrome();break;
 case 'resume':if(resume){device=resume.device;put('device',device);active=resume.id;step=resume.step;finished=false;showHelp=false;render(true)}break;
 case 'next':if(step===data(active).steps.length-1){finished=true;completed[key(active)]=true;put('complete',JSON.stringify(completed));clearProgress()}else step++;showHelp=false;render(true);break;
 case 'back':step=Math.max(0,step-1);showHelp=false;render(true);break;
 case 'help':showHelp=!showHelp;render(false);(showHelp?el('step-help'):document.querySelector('[data-act="help"]'))?.focus();break;
 case 'restart':step=0;finished=false;showHelp=false;render(true);break;
 }
});
render(false);
