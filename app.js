'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const git = 'https://github.com/1x4x/';
const page = new URL(location.href);
const description = $('meta[name="description"]');
const swedishDescription = description.content;
let en = page.searchParams.get('lang') === 'en';
const t = (sv, english) => en ? english : sv;
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const nav = $('#navigation'), menuButton = $('.nav-switch');
const grid = $('.work-grid'), dialog = $('#project'), topic = $('#topic');
let filter = 'all';
const projects = [
  {
    key:'cms', type:'web', name:'Walter Happy CMS', repo:'walter-happy-cms', file:'Components/Admin.razor',
    tags:['Blazor','.NET 10','JSON'],
    intro:['En visuell sidbyggare där du kan dra och släppa bilder, text och video.', 'A visual page builder for arranging images, text and videos by drag and drop.'],
    description:['I den här Blazor-prototypen består en sida av flyttbara block. Varje block har egna inställningar för innehåll, färg och avstånd. När sidan sparas skriver appen blocken till en JSON-fil.', 'In this Blazor prototype, a page is a list of movable blocks. Each block has settings for content, colour and spacing. Saving the page writes those blocks to a JSON file.'],
    demo:cmsDemo
  },
  {
    key:'movie', type:'api', name:'Movie API', repo:'21-walter-movieapi', file:'Controllers/MoviesController.cs',
    tags:['ASP.NET Core','EF Core','SQLite'],
    intro:['Ett sökbart filmbibliotek med kopplingar mellan filmer, skådespelare och recensioner.', 'A searchable film library connecting movies, actors and reviews.'],
    description:['En skådespelare kan ha olika roller i flera filmer. I det här övningsprojektet kopplar EF Core ihop skådespelare och filmer i SQLite. Ett REST-API låter dig söka på bland annat årtal och skådespelare.', 'An actor can play different roles in several movies. This exercise uses EF Core to link actors and movies in SQLite. A REST API supports filtering by year and actor.'],
    demo:movieDemo
  },
  {
    key:'foodi', type:'web', name:'FOODI Food Admin', repo:'walter.nu-foodadmin', file:'Views/Home/Index.cshtml',
    tags:['ASP.NET MVC','C#','JSON'],
    intro:['Digitala restaurangmenyer för stora skärmar med tre teman och en egen adminvy.', 'Digital restaurant menus for large screens with three themes and an admin view.'],
    description:['I adminvyn väljer restaurangen bilder, priser och vilka rätter som finns att beställa. TV-vyn hämtar menyn från samma data och visar de tillgängliga rätterna i det valda temat.', 'The admin view lets a restaurant choose images, prices and which dishes are available. The TV view reads the same data and displays available dishes using the selected theme.'],
    demo:foodDemo
  },
  {
    key:'calendar', type:'api', name:['Kalender-API','Calendar API'], repo:'20-webapi-ef-fluentapi', file:'Namedays.cs',
    tags:['C#','ASP.NET Core','JSON'],
    intro:['Svenska namnsdagar, flaggdagar, födelsedagar och temadagar i ett API.', 'One API for Swedish name days, flag days, birthdays and theme days.'],
    description:['Vilka har namnsdag på ett visst datum? Det här API:et kan söka både på datum och på namn. Exemplet nedan använder de 628 posterna i projektets namnsdagslista.', 'Whose name day is it on a given date? This API can search by both name and date. The example uses the 628 entries in the project’s name day list.'],
    demo:calendarDemo
  },
  {
    key:'clean', type:'arch', name:'Clean Architecture', repo:'30-clean-architecture', file:'src/CleanArchitecture.Domain/Order.cs',
    tags:['C#','.NET 8','xUnit'],
    intro:['Ett ordersystem som visar hur affärsregler kan testas utan webbserver eller databas.', 'An order example showing how to test business rules without a web server or database.'],
    description:['En order måste innehålla minst en vara innan den kan bekräftas. Efter bekräftelsen är den låst. Jag har lagt båda reglerna i domänklassen Order så att de gäller oavsett vilket gränssnitt som används.', 'An order must contain at least one item before it can be confirmed. Once confirmed it is locked. Both rules live in the Order domain class, so they apply regardless of the interface.'],
    demo:orderDemo
  },
  {
    key:'product', type:'api', name:'Product API', repo:'2000-product-webapi', file:'ProductAPI/Services/InventoryPolicy.cs',
    tags:['ASP.NET Core','EF Core','MySQL'],
    intro:['Lagerhantering med reservationer, inköpsförslag och olika priser för återförsäljare.', 'Inventory management with reservations, reorder suggestions and reseller pricing.'],
    description:['Varor som redan är reserverade ska räknas bort innan lagret jämförs med beställningsgränsen. Både inköpsflödet och adminvyn använder samma regler i C#.', 'Reserved items are subtracted before comparing stock to the reorder threshold. The purchasing workflow and admin view share the same C# rules.'],
    demo:stockDemo
  }
];
const projectName = p => Array.isArray(p.name) ? t(...p.name) : p.name;
const tags = p => '<div class="tags">'+p.tags.map(tag=>`<span>${tag}</span>`).join('')+'</div>';
function renderProjects() {
  grid.innerHTML = projects.map((p,i)=>`
    <article class="card row${Math.floor(i/2)}" data-type="${p.type}">
      <div class="cover" aria-hidden="true"></div>
      <div class="card-content">
        <div class="card-head">
          <h3><button data-show="${p.key}" aria-haspopup="dialog" aria-label="${projectName(p)} · ${t('Visa projekt och demo','View project and demo')}">${projectName(p)}</button></h3>
          <a target="_blank" rel="noopener noreferrer" href="${git+p.repo}" aria-label="${projectName(p)} ${t('på GitHub','on GitHub')}">${icon('github')}</a>
        </div>
        <p>${t(...p.intro)}</p>${tags(p)}
        <span class="try" aria-hidden="true">${icon('play')}${t('Utforska projektet','Explore project')}</span>
      </div>
    </article>`).join('');
  showFilter(filter);
}
function showFilter(value) {
  filter=value;
  $$('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed', btn.dataset.filter===value));
  $$('.card',grid).forEach(item=>item.hidden=value!=='all' && item.dataset.type!==value);
  const n=$$('.card:not([hidden])',grid).length;
  $('#project-count').textContent=t(n+' projekt visas',n+(n===1?' project':' projects')+' shown');
  updateNav();
}
$$('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>showFilter(btn.dataset.filter)));
function issue() {
  $('#issue-link').href=git+topic.value+'/issues/new';
}
topic.addEventListener('change', issue);
function translate() {
  description.content=t(swedishDescription,'Explore Walter Schötz’s C#, .NET and Blazor projects. Try the interactive examples and follow each idea to its source code on GitHub.');
  document.documentElement.lang=t('sv','en');
  document.title='Walter Schötz – '+t('Systemutvecklare inom C# och .NET','C# and .NET software developer');
  $$('[data-en]').forEach(el=>{
    if(!el.hasAttribute('data-sv')) el.dataset.sv=el.textContent;
    el.textContent=t(el.dataset.sv, el.dataset.en);
  });
  $('.lang').lang=t('en','sv');
  $('.lang').setAttribute('aria-label',t('Switch to English','Byt till svenska'));
  $('.lang span').textContent=t('EN','SV');
  $('.close').setAttribute('aria-label',t('Stäng','Close'));
  $('.filters').setAttribute('aria-label',t('Filtrera projekt','Filter projects'));
  nav.setAttribute('aria-label',t('Huvudmeny','Main navigation'));
  menuButton.setAttribute('aria-label',t('Meny','Menu'));
  const lastTopic=topic.value;
  topic.replaceChildren(new Option(t('Allmän fråga','General question'),'1x4x'), ...projects.map(p=>new Option(projectName(p),p.repo)));
  if(lastTopic) topic.value=lastTopic;
  issue();
  renderProjects();
}
$('.lang').addEventListener('click',()=>{
  en=!en;
  const url = new URL(location.href);
  if (en) url.searchParams.set('lang','en');
  else url.searchParams.delete('lang');
  history.replaceState(history.state,'',url);
  translate();
});
function menu(open) {
  nav.classList.toggle('open',open);
  menuButton.setAttribute('aria-expanded',open);
  $('.nav-switch use').setAttribute('href',open?'#i-close':'#i-menu');
}
menuButton.addEventListener('click',e=>{
  const opening=!nav.classList.contains('open');
  menu(opening);
  if(opening && e.detail===0) $('a',nav).focus();
});
document.addEventListener('click',e=>{
  if(!menuButton.contains(e.target)) menu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) {menu(false);menuButton.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.bar')) menu(false)});
const anchors=$$('a',nav);
const sections=anchors.map(a=>$(a.hash));
function updateNav(){
  let current=0;
  sections.forEach((section,i)=>{
    if(section.getBoundingClientRect().top<=Math.max(110,innerHeight*.28)) current=i;
  });
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4) {
    current=(location.hash==='#om' && $('#om').getBoundingClientRect().top>=0) ? 2 : 3;
  }
  anchors.forEach((a,i)=>{
    if(current===i) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',()=>{updateNav();if(innerWidth>820)menu(false)});
window.addEventListener('hashchange',updateNav);
function openProject(p){
  $('.detail').innerHTML=`
    <div class="detail-cover cover row${Math.floor(projects.indexOf(p)/2)} ${projects.indexOf(p)%2?'even':'odd'}"></div>
    <div class="detail-copy">
      <h2 id="detail-title">${projectName(p)}</h2>
      ${tags(p)}
      <p>${t(...p.description)}</p>
      <section class="demo">
        <h3>${icon('play')}${t('Testa ett exempel','Try an example')}</h3>
        <div class="example"></div>
        <p class="hint">${t('Lokal demo i webbläsaren. Inget skickas till projektet.','Local browser demo. Nothing is sent to the project.')}</p>
      </section>
      <div class="detail-links">
        <a class="btn primary" target="_blank" rel="noopener noreferrer" href="${git+p.repo}/blob/main/${p.file}">${icon('code')}${t('Se koden','View code')}</a>
        <a class="btn secondary" target="_blank" rel="noopener noreferrer" href="${git+p.repo}">${icon('github')}${t('Hela projektet','Full project')}</a>
      </div>
    </div>`;
  p.demo($('.example'));
  dialog.showModal();
  dialog.scrollTop=0;
}
grid.addEventListener('click',e=>{
  const button=e.target.closest('[data-show]');
  if(button) openProject(projects.find(p=>p.key===button.dataset.show));
});
$('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{$('.detail').replaceChildren()});
function stars() {
  let seed=3814;
  const r=()=>((seed=(seed*16807)%2147483647)/2147483647);
  const lights=[[4.1,29,9],[26,11,10],[39,16.3,14],[46,69,11],[32.5,85,8],[6.5,79,6],[51,9,7],[59,32,8],[84,17,7],[36,49,6]];
  for(let i=0;i<88;i++) lights.push([r()*58,r()*98,1+Math.floor(r()*1.53)]);
  $('.stars').innerHTML=lights.map(([x,y,d])=>`<i class="${d>=6?'bright':''}" style="--x:${x}%;--y:${y}%;--size:${d}px;--opacity:${d>5?.85:r()*.55+.1};--time:${r()*2.5+1.5}s"></i>`).join('');
}
$('#year').textContent=new Date().getFullYear();
stars();
translate();
window.addEventListener('load',updateNav);


// The examples mirror a small part of each project and run without a .NET server.
function cmsDemo(root) {
  const blocks=[t('Rubrik','Heading'),t('Bild','Image'),t('Brödtext','Body text')];
  root.innerHTML=`<p>${t('Dra blocken eller använd knapparna för att byta ordning.','Drag the blocks or use the buttons to change their order.')}</p>
    <div class="blocks"></div><span class="sr" role="status"></span>`;
  const list=$('.blocks',root);
  let dragged=null;
  function show(){
    list.innerHTML=blocks.map((name,i)=>`<div class="block" draggable="true" data-at="${i}">
      <span class="grip" aria-hidden="true"></span><strong>${name}</strong>
      <button data-dir="-1" aria-label="${t('Flytta upp','Move up')} · ${name}" ${i===0?'disabled':''}>${t('Upp','Up')}</button>
      <button data-dir="1" aria-label="${t('Flytta ner','Move down')} · ${name}" ${i===blocks.length-1?'disabled':''}>${t('Ner','Down')}</button>
    </div>`).join('');
  }
  function move(from,to,dir){
    blocks.splice(to,0,blocks.splice(from,1)[0]);
    show();
    if(dir){
      const block=list.children[to];
      const same=$('[data-dir="'+dir+'"]',block);
      (same.disabled ? $('button:not(:disabled)',block) : same).focus({preventScroll:true});
    }
    $('[role=status]',root).textContent=blocks.join(', ');
  }
  list.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b) return;
    const i=Number(b.parentNode.dataset.at);
    move(i,i+Number(b.dataset.dir),b.dataset.dir);
  });
  list.addEventListener('dragstart',e=>{
    const block=e.target.closest('.block');
    dragged=Number(block.dataset.at);
    e.dataTransfer.setData('text/plain',block.querySelector('strong').textContent);
    e.dataTransfer.effectAllowed='move';
  });
  list.addEventListener('dragover',e=>{
    if(dragged===null)return;
    e.preventDefault();
    $$('.block',list).forEach(b=>b.classList.toggle('over',b===e.target.closest('.block')));
  });
  list.addEventListener('drop',e=>{
    if(dragged===null) return;
    e.preventDefault();
    const target=e.target.closest('.block');
    if(target)move(dragged,Number(target.dataset.at));
    dragged=null;
  });
  list.addEventListener('dragend',()=>{
    dragged=null;
    $$('.block',list).forEach(b=>b.classList.remove('over'));
  });
  show();
}
function choose(root,labels,change){
  const buttons=$('.options',root);
  buttons.innerHTML=labels.map(label=>`<button>${label}</button>`).join('');
  function set(i){
    $$('button',buttons).forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i));
    change(i);
  }
  $$('button',buttons).forEach((btn,i)=>btn.addEventListener('click',()=>set(i)));
  set(0);
}
function movieDemo(root){
  const movies=[{title:'Forrest Gump',year:1994,duration:142},{title:'Cast Away',year:2000,duration:143}];
  root.innerHTML=`<p>${t('Filtrera projektets två exempelfilmer efter premiärår.','Filter the project’s two sample films by year of release.')}</p><div class="options"></div><div class="movies" aria-live="polite"></div>`;
  choose(root,[t('Alla år','All years'),'1994','2000'],i=>{
    const year=i?movies[i-1].year:null;
    $('.movies',root).innerHTML='<code>GET /api/movies'+(year?'?year='+year:'')+'</code>'+
      movies.filter(m=>!year||m.year===year).map(m=>`<div class="line"><strong>${m.title}</strong><span>${m.year} · ${m.duration} min</span></div>`).join('');
  });
}
function foodDemo(root){
  root.innerHTML=`<p>${t('Välj tema för kvällens pizzameny.','Pick a theme for tonight’s pizza menu.')}</p><div class="options"></div>
  <div class="pizza">
    <strong>${t('Kvällens pizzor','Tonight’s pizzas')}</strong>
    <div class="line"><span>Margherita</span><b>105 kr</b></div>
    <div class="line"><span>Capricciosa</span><b>125 kr</b></div>
    <div class="line"><span>Quattro Formaggi</span><b>135 kr</b></div>
  </div>`;
  choose(root,['Noir & Gold','Ember & Flame','Neon Bistro'],i=>$('.pizza',root).dataset.theme=i);
}
let calendar;
async function calendarDemo(root){
  root.innerHTML=`<label for="name-search">${t('Sök efter ett förnamn','Search for a first name')}</label>
    <input id="name-search" type="search" value="Valter" autocomplete="off" maxlength="60">
    <div class="names" role="status"></div>`;
  const field=$('input',root), result=$('.names',root);
  result.textContent=t('Läser in namn…','Loading names…');
  try{
    if(!calendar) {
      const response=await fetch('assets/namedays.json');
      if(!response.ok) throw Error();
      calendar=await response.json();
    }
  }catch{
    result.textContent=t('Kunde inte läsa listan. Öppna projektet på GitHub för att se alla namn.','Could not load the list. Open the GitHub project to see all names.');
    return;
  }
  const format=new Intl.DateTimeFormat(t('sv-SE','en-GB'),{month:'long',day:'numeric'});
  function search(){
    const match=field.value.trim().toLocaleLowerCase('sv-SE');
    result.replaceChildren();
    if(!match){result.textContent=t('Prova till exempel Astrid.','Try Astrid, for example.');return}
    const found=calendar.filter(([name])=>name.toLocaleLowerCase('sv-SE').includes(match));
    if(!found.length){result.textContent=t('Inget namn i listan matchar sökningen.','No names match your search.');return}
    for(const [name,day,month] of found){
      const row=document.createElement('div');
      row.className='line';
      const n=document.createElement('strong');
      n.textContent=name;
      row.append(n,format.format(new Date(2024,month-1,day)));
      result.append(row);
    }
  }
  field.addEventListener('input',search);
  field.addEventListener('focus',()=>field.select(),{once:true});
  search();
}
function orderDemo(root) {
  let count=0,locked=false;
  root.innerHTML=`<p>${t('Prova att bekräfta en tom order. Lägg sedan till en vara och försök igen.','Try confirming an empty order. Then add an item and try again.')}</p>
    <div class="line"><strong>${t('Kaffemugg','Coffee mug')} · 95 kr</strong><span></span></div>
    <div class="options"><button>${t('Lägg till','Add item')}</button><button>${t('Bekräfta','Confirm')}</button><button>${t('Börja om','Reset')}</button></div><div class="result" role="status"></div>`;
  const [add,confirm,reset]=$$('button',root);
  function refresh(message){
    $('.line span',root).textContent=count+' × 95 = '+count*95+' kr';
    $('.result',root).textContent=message;
    add.disabled=confirm.disabled=locked;
  }
  add.onclick=()=>{count++;refresh(t('Du kan nu bekräfta ordern.','You can now confirm the order.'))};
  confirm.onclick=()=>{
    locked=count>0;
    refresh(locked?t('Ordern är bekräftad och låst.','Order confirmed and locked.'):t('En tom order kan inte bekräftas.','An empty order cannot be confirmed.'));
  };
  reset.onclick=()=>{count=0;locked=false;refresh('')};
  refresh('');
}
function stockDemo(root) {
  root.innerHTML=`<p>${t('Butiken har 60 varor på hyllan. Målet är 100 och gränsen för att beställa är 20 %.','The shop has 60 items on hand. Its target is 100 and the reorder threshold is 20%.')}</p>
    <div class="line"><label for="reserve">${t('Reserverade varor','Reserved items')}</label><output for="reserve"></output></div>
    <input id="reserve" type="range" min="0" max="60" step="1" value="40">
    <div class="result" role="status"></div>`;
  const slider=$('input',root);
  function update(){
    const left=60-Number(slider.value);
    $('output',root).textContent=slider.value;
    $('.result',root).textContent=t(left+' tillgängliga. ',left+' available. ')+(left<=20
      ? t('Lågt lager! Beställ '+(100-left)+' till.','Low stock! Reorder '+(100-left)+' items.')
      : t('Lagret är över beställningsgränsen.','Stock is above the reorder threshold.'));
  }
  slider.oninput=update;
  update();
}

