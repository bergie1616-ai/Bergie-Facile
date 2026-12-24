/* Original simplified interface diagrams. No real personal data or external screenshots. */
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function visual(s){
 const title=esc(s.screen[lang]), target=esc(s.target[lang]), mo=['android','iphone','ipad'].includes(device);
 const apple=['iphone','ipad','mac'].includes(device), tr=(f,e)=>esc(t(f,e));
 const glyph=k=>svg(k);
 const mark=(content,extra='')=>'<span class="mark '+extra+'">'+content+'</span>';
 const small=(icon,label)=>'<span class="mini">'+glyph(icon)+'<span>'+label+'</span></span>';
 const hit=(icon,label)=>mark(glyph(icon)+'<span>'+label+'</span>','mini chosen');
 const row=(icon,label,selected=false)=>'<div class="mockrow'+(selected?' selected':'')+'">'+(selected?mark(glyph(icon)+'<span>'+label+'</span>','rowhit'):glyph(icon)+'<span>'+label+'</span>')+'</div>';
 const homeApps=[['phone',tr('Téléphone','Phone')],['message',tr('Messages','Messages')],['browser',tr('Internet','Internet')],['photo',tr('Appareil photo','Camera')],['settings',tr('Réglages','Settings')],['mail',tr('Courriel','Email')]];
 const bars=(top='')=>'<div class="mockbar"><span>'+top+'</span><span>◉ ◌ ▮</span></div>';
 const fauxLine=(s)=>'<span class="fauxline">'+s+'</span>';
 const pict=()=>'<div class="samplephoto">'+glyph('photo')+'</div>';
 let icon=s.icon;
 if(icon==='gallery'&&apple)icon='flower';if(icon==='flower'&&!apple)icon='gallery';
 const generic=()=>row(s.icon,target,true);
 let body='';
 switch(s.scene){
 case 'apps':{
   const context=homeApps.filter(([i,label])=>i!==icon&&label!==target).slice(0,5);
   body=bars('10:20')+'<div class="apps-grid">'+context.slice(0,3).map(([i,l])=>small(i,l)).join('')+(icon==='gallery'&&!apple?hit('pinwheel','Photos')+hit('gallery',tr('Galerie','Gallery'))+small('settings',tr('Paramètres','Settings')):hit(icon,target)+context.slice(3).map(([i,l])=>small(i,l)).join(''))+'</div><div class="home-line"></div>';break}
 case 'dock':body='<div class="deskspace"><span>'+title+'</span></div><div class="dockline">'+small('folder',tr('Fichiers','Files'))+hit(icon,target)+small('browser','Safari')+small('mail','Mail')+'</div>';break;
 case 'taskbar':body='<div class="deskspace">'+(icon==='wifi'?'<span>'+tr('Bureau','Desktop')+'</span>':'<span>'+tr('Écran principal','Desktop')+'</span>')+'</div><div class="taskline">'+(icon==='windows'?hit(icon,target):small('windows',tr('Démarrer','Start')))+(icon==='folder'?hit(icon,target):small('folder',tr('Fichiers','Files')))+small('search',tr('Rechercher','Search'))+'<span class="taskspace"></span>'+(icon==='wifi'?hit(icon,target):small('wifi','Wi-Fi'))+'<span class="micro-label">10:20</span></div>';break;
 case 'menubar':body='<div class="macbar">'+(icon==='apple'?hit(icon,target):small('apple','Apple'))+'<span>Finder</span><span class="taskspace"></span>'+(icon==='wifi'?hit(icon,target):small('wifi','Wi-Fi'))+'<span>10:20</span></div><div class="deskspace"><span>'+title+'</span></div>';break;
 case 'list':body=bars(title)+row('search',tr('Rechercher','Search'))+generic()+row('settings',tr('Autres options','Other options'));break;
 case 'photos':body=bars(title)+'<div class="photogrid">'+pict()+mark(pict()+'<span>'+target+'</span>','photohit')+pict()+pict()+'</div>';break;
 case 'photo':body=bars(title)+pict()+'<div class="mocktoolbar">'+small('photo',tr('Photo','Photo'))+hit(icon,target)+small('settings',tr('Autres','More'))+'</div>';break;
 case 'field':body=bars(title)+'<div class="formmock">'+fauxLine(s.icon==='lock'?tr('Réseau de la maison','Home network'):tr('Exemple de case à remplir','Example field'))+mark(glyph(s.icon)+'<span>'+target+'</span>','mockfield')+'<div class="placeholder-line"></div></div>';break;
 case 'compose':body=bars(title)+'<div class="formmock">'+fauxLine(tr('À : votre proche','To: your contact'))+fauxLine(tr('Bonjour !','Hello!'))+(icon==='send'?pict():'')+'</div><div class="mocktoolbar">'+(icon==='attach'?hit('attach',target):small('attach',tr('Joindre','Attach')))+(icon==='send'?hit('send',target):small('send',tr('Envoyer','Send')))+'</div>';break;
 case 'filepicker':body=bars(title)+row('folder',tr('Images','Pictures'))+row('photo',target,true)+'<div class="mocktoolbar">'+small('check',tr('Ouvrir','Open'))+'</div>';break;
 case 'dialog':body=bars(title)+'<div class="dialogmock">'+glyph(icon)+'<div class="mockline"></div>'+mark('<span>'+target+'</span>','mockbutton')+'</div>';break;
 case 'networks':body=bars(title)+row('wifi',tr('Autre réseau','Other network'))+row(icon,target,true)+row('wifi',tr('Autre réseau','Other network'));break;
 case 'toggle':body=bars(title)+mark('<span>'+target+'</span><span class="switchdiagram"><b></b></span>','rowhit')+'<div class="mockline"></div><div class="mockline"></div>';break;
 case 'quick':body=bars(title)+'<div class="quickbox">'+hit('wifi',target)+small('video',tr('Autres','More'))+'</div><div class="mockline"></div>';break;
 case 'slider':body=bars(title)+'<div class="slidermock"><span class="little-a">A</span>'+mark('<span class="slidertrack"><span></span></span>','slidermark')+'<span class="big-a">A</span></div><div class="mockcaption">'+target+'</div>';break;
 case 'meeting':body=bars(title)+'<div class="videoexample">'+glyph('person')+'<span>'+tr('Aperçu de l’appel','Call preview')+'</span></div><div class="mocktoolbar">'+(icon==='end'?small('video',tr('Caméra','Camera')):hit(icon,target))+(icon==='end'?hit('end',target):small('end',tr('Raccrocher','Hang up')))+'</div>';break;
 case 'remote':body='<div class="remote-mock"><div class="remote-top">'+(icon==='power'?hit('power',target):small('power',tr('Marche','Power')))+(icon==='input'?hit('input',target):small('input','SOURCE'))+'</div><div class="remote-mid"><span class="remote-dir">▲</span><div class="remote-round">'+(icon==='check'?mark('<span>OK</span>','remote-ok'): '<span>OK</span>')+'</div><span class="remote-dir">▼</span></div><span class="remote-line"></span></div>';break;
 case 'device':body='<div class="tvdiagram">'+glyph('tv')+'</div>'+mark(glyph(icon)+'<span>'+target+'</span>','rowhit');break;
 case 'tvlist':body=bars(title)+row('tv','HDMI 1')+row('tv',target,true)+row('tv','HDMI 3');break;
 case 'warning':body=bars(title)+'<div class="warningbubble">'+glyph(icon)+mark('<span>'+target+'</span>','mock-warning')+'<span>'+tr('Exemple fictif','Fictional example')+'</span></div>';break;
 case 'contact':body=bars(title)+row('person',target,true)+row('phone',tr('Appeler','Call'));break;
 case 'message':body=bars(title)+'<div class="message-bubble">'+tr('Bonjour !','Hello!')+'</div>'+row(icon,target,true);break;
 case 'preview':body=bars(title)+row(icon,target,true)+(icon==='check'?pict():'<div class="textpreview">'+tr('Bonjour, voici un exemple de texte.','Hello, here is some sample text.')+'</div>');break;
 default:body=bars(title)+generic();
 }
 let layout=(s.scene==='remote'||s.scene==='device')?'television':mo?(device==='ipad'?'tablet':'mobile'):'desktop';
 return '<figure class="visual-example"><figcaption class="visual-top"><span>'+tr('Repère visuel','Visual clue')+'</span><span class="targetlegend"><i aria-hidden="true"></i>'+tr('À chercher','Look for this')+'</span></figcaption><div class="mock-frame '+layout+'" aria-hidden="true">'+body+'</div><p class="visual-target">'+tr('Repère :','Look for:')+' <strong>'+target+'</strong></p><p class="caption">'+tr('Dessin simplifié. Ce n’est pas votre écran réel. Les menus peuvent varier.','Simplified drawing, not your actual screen. Menus may vary.')+'</p></figure>';
}
