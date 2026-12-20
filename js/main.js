(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var GH='https://github.com/joao-arrais7', LI='https://www.linkedin.com/in/jo%C3%A3o-arrais-748095341/';

function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},2200)}
function go(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth'})}

/* ---------- Tema ---------- */
function setTheme(t){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('jp-tema',t)}catch(e){}
  $('#themeBtn').textContent=t==='dark'?'Tema claro':'Tema escuro'}
function toggleTheme(e){var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
  if(!document.startViewTransition||reduce){setTheme(next);return}
  var x=(e&&e.clientX)||innerWidth-60,y=(e&&e.clientY)||30,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(function(){setTheme(next)}).ready.then(function(){
    document.documentElement.animate({clipPath:['circle(0 at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:350,easing:'cubic-bezier(.2,.8,.2,1)',pseudoElement:'::view-transition-new(root)'})})}
$('#themeBtn').addEventListener('click',toggleTheme);
setTheme(document.documentElement.getAttribute('data-theme')||'dark');

/* ---------- Barra de progresso e menu ativo ---------- */
var prog=$('#progress');
function onScroll(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;prog.style.width=(max>0?h.scrollTop/max*100:0)+'%'}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
    document.querySelectorAll('#navLinks a,#tabbar a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
  document.querySelectorAll('section[id],header[id]').forEach(function(s){io.observe(s)});
}

/* ---------- Cargo digitando ---------- */
if(!reduce){
  var roles=['Software Development','Data Analytics','Python · SQL · Java','Sites para pequenos negócios'],ri=0,ci=roles[0].length,del=true,roleEl=$('#role');
  (function tick(){var w=roles[ri];
    if(del){ci--;if(ci===0){del=false;ri=(ri+1)%roles.length}}else{ci++;if(ci===roles[ri].length){del=true;roleEl.textContent=roles[ri];return setTimeout(tick,2200)}}
    roleEl.textContent=(del?w:roles[ri]).slice(0,ci)||' ';setTimeout(tick,del?35:70)})();
  /* primeira pausa antes de começar a apagar é dada pelo setTimeout inicial */
}

/* ---------- Projetos ---------- */
var PROJECTS=[
 {id:'fintrack',prob:'Um app de finanças desktop (JavaFX + JDBC) só funcionava numa máquina e não podia ser usado por outros sistemas.',role:'Projeto individual: migrei a lógica para uma API REST e adicionei autenticação e documentação.',result:'API com endpoints documentados no Swagger e acesso protegido por JWT.',name:'FinTrack API',kind:'API RESTful · Java',tags:['java','api'],
  desc:'API de finanças pessoais, evolução de um app desktop (JavaFX + JDBC) para uma arquitetura RESTful com autenticação segura e documentação interativa.',
  feats:['Endpoints REST para controle financeiro','Persistência com Spring Data JPA e Hibernate','Autenticação e autorização com JWT','Documentação interativa com Swagger / OpenAPI'],
  flow:['Cliente HTTP','Spring Security + JWT','Controllers REST','Spring Data JPA','Banco de dados'],
  learn:['Migração de app desktop para API RESTful','Mapeamento objeto-relacional com JPA','Segurança de API com tokens JWT','Documentação de API com OpenAPI'],
  stack:['Java','Spring Boot','Spring Data JPA','Spring Security','JWT','Swagger']},
 {id:'taskmanager',prob:'Organizar tarefas pessoais com uma interface simples e dados que não se perdem ao fechar o app.',role:'Projeto individual, do zero: interface, banco, arquitetura e testes.',result:'App desktop com MVC, padrão DAO e testes automatizados com JUnit 5.',name:'TaskManager',kind:'App desktop · Java',tags:['java','desktop'],
  desc:'Aplicação desktop de gerenciamento de tarefas feita do zero, com interface gráfica, persistência em banco de dados e testes automatizados.',
  feats:['Criar, editar, remover e concluir tarefas','Busca de tarefas por título','Contadores de pendentes e concluídas','Dados persistidos em MySQL'],
  flow:['Tela FXML','Controller (MVC)','DAO genérico','JDBC','MySQL 8'],
  learn:['Padrão DAO para isolar a persistência','Generics para reaproveitar código','Arquitetura MVC com FXML','Testes unitários com JUnit 5','Boas práticas de segurança de credenciais'],
  stack:['Java 25','JavaFX 25','MySQL 8','JDBC','JUnit 5','Maven']},
 {id:'estoque',prob:'Controlar entrada, saída e histórico de produtos sem planilha solta e sem instalar nada além do Python.',role:'Projeto individual: interface, CRUD, banco e log de auditoria.',result:'App que roda só com a biblioteca padrão e registra cada operação. Tem uma demo web nesta página.',name:'Controle de Estoque',kind:'App desktop · Python',tags:['python','desktop'],
  desc:'Aplicação desktop para controle de estoque com CRUD completo, interface gráfica e log de auditoria de todas as operações. Sem dependências externas.',
  feats:['Cadastro de produtos com nome, categoria, quantidade e preço','Tabela com seleção de linha para edição','Atualização e exclusão de produtos','Log de auditoria em arquivo e script de dados de exemplo'],
  flow:['Interface Tkinter / ttk','Validação do formulário','CRUD em SQLite','log_estoque.txt'],
  learn:['CRUD completo com sqlite3','Interface gráfica com Tkinter e Treeview','Registro de auditoria de cada operação','Projeto que roda só com a biblioteca padrão do Python'],
  stack:['Python','Tkinter','SQLite'],link:'https://github.com/joao-arrais7/Gerenciador_Estoque.py',demo:true},
 {id:'agendamento',name:'Sistema de Agendamento · Barbearia',kind:'Projeto para cliente',tags:['web','js'],private:true,soon:true,
  desc:'Sistema de agendamento desenvolvido para uma barbearia. Detalhes do projeto em breve.',
  feats:[],flow:[],learn:[],stack:['HTML','CSS','JavaScript']}
];
var FILTERS=[['todos','Todos'],['python','Python'],['js','JavaScript'],['java','Java'],['web','Web'],['desktop','Desktop']];
var curFilter='todos';
function drawFilters(){$('#filters').innerHTML=FILTERS.map(function(f){return '<button type="button" class="filter" data-f="'+f[0]+'" aria-pressed="'+(f[0]===curFilter)+'">'+f[1]+'</button>'}).join('')}
function drawProjects(){
  var q=$('#projSearch').value.trim().toLowerCase();
  var list=PROJECTS.filter(function(p){
    var okF=curFilter==='todos'||p.tags.indexOf(curFilter)>-1;
    var hay=(p.name+' '+p.kind+' '+p.desc+' '+p.stack.join(' ')).toLowerCase();
    return okF&&(!q||hay.indexOf(q)>-1)});
  $('#projList').innerHTML=list.length?list.map(function(p){
    return '<article class="proj"><div class="kind">'+esc(p.kind)+'</div><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p>'+
      '<div class="chips">'+p.stack.map(function(s){return '<span class="chip">'+esc(s)+'</span>'}).join('')+'</div>'+
      '<div class="proj-actions">'+(p.private?'<span class="priv">'+(p.soon?'Em breve':'Projeto de cliente · código privado')+'</span>':'<a class="btn small primary" href="'+(p.link||'https://github.com/joao-arrais7')+'" target="_blank" rel="noopener">Ver no GitHub ↗</a>')+
      (p.demo?'<a class="btn small" href="#demo">Testar demo</a>':'')+
      '</div></article>'}).join('')
    :'<p class="empty">Nenhum projeto encontrado. Limpe a busca ou escolha outro filtro.</p>';
}
$('#filters').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;curFilter=b.dataset.f;drawFilters();drawProjects()});
$('#projSearch').addEventListener('input',drawProjects);
var dlg=$('#projDlg');
var dlgOpener=null;
function openProject(id){dlgOpener=document.activeElement;var p=PROJECTS.filter(function(x){return x.id===id})[0];if(!p)return;
  var li=function(a){return '<ul>'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'};
  $('#dlgBody').innerHTML='<div class="dlg-head"><div><div class="kind">'+esc(p.kind)+'</div><h3 id="dlgTitle">'+esc(p.name)+'</h3></div><button type="button" class="x" data-close aria-label="Fechar">✕</button></div>'+
    '<p>'+esc(p.desc)+'</p>'+(p.prob?'<h4>O problema</h4><p>'+esc(p.prob)+'</p><h4>Minha parte</h4><p>'+esc(p.role)+'</p><h4>Resultado</h4><p>'+esc(p.result)+'</p>':'')+'<h4>Como funciona</h4><div class="flow">'+p.flow.map(function(s){return '<span>'+esc(s)+'</span>'}).join('<em>→</em>')+'</div>'+
    '<h4>Funcionalidades</h4>'+li(p.feats)+'<h4>O que apliquei</h4>'+li(p.learn)+
    '<h4>Tecnologias</h4><div class="chips">'+p.stack.map(function(s){return '<span class="chip">'+esc(s)+'</span>'}).join('')+'</div>'+
    ((p.link||p.demo)?'<div class="btns" style="margin-top:22px">'+(p.demo?'<a class="btn small primary" href="#demo" data-close>Testar demo</a>':'')+(p.link?'<a class="btn small" href="'+p.link+'" target="_blank" rel="noopener">Ver código no GitHub</a>':'')+'</div>':'');
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');var fx=dlg.querySelector('.x');if(fx)fx.focus()}
dlg.addEventListener('close',function(){if(dlgOpener&&document.contains(dlgOpener))dlgOpener.focus()});
document.addEventListener('click',function(e){
  var o=e.target.closest('[data-open]');if(o){openProject(o.dataset.open);return}
  if(e.target.closest('[data-close]')||e.target===dlg){dlg.close()}
  var c=e.target.closest('[data-copy]');if(c){var txt=c.dataset.copy;
    try{navigator.clipboard.writeText(txt).then(function(){toast('Link copiado')},function(){toast('Não foi possível copiar. Selecione o link e copie.')})}catch(err){toast('Não foi possível copiar. Selecione o link e copie.')}}
});
(function boot(){var el=document.getElementById('boot');if(!el)return;
  var seen=false;try{seen=sessionStorage.getItem('jp-boot')==='1'}catch(e){}
  if(reduce||seen){el.remove();return}
  try{sessionStorage.setItem('jp-boot','1')}catch(e){}
  var lines=['> boot portfolio.sys','> carregando módulos ......... [ok]','> python · sql · java ........ [ok]','> data.analytics ............. [ok]','> acesso liberado. bem-vindo.'];
  var out=document.getElementById('bootTxt'),i=0,done=false;
  function end(){if(done)return;done=true;el.classList.add('done');setTimeout(function(){el.remove()},260)}
  (function next(){if(done)return;if(i<lines.length){out.textContent+=lines[i++]+'\n';setTimeout(next,170)}else setTimeout(end,250)})();
  document.getElementById('bootSkip').addEventListener('click',end);
  document.addEventListener('keydown',function k(e){if(e.key==='Escape'||e.key==='Enter'){end();document.removeEventListener('keydown',k)}});
})();
var GLYPHS='!<>-_\\/[]{}=+*^?#01';
function scramble(el){if(!el||reduce)return;var final=el.textContent,f=0,total=18;
  (function step(){f++;el.textContent=final.split('').map(function(ch,i){if(ch===' ')return ' ';return (i/final.length)<(f/total)?ch:GLYPHS[(Math.random()*GLYPHS.length)|0]}).join('');
    if(f<total)requestAnimationFrame(step);else el.textContent=final})()}
drawFilters();drawProjects();
(function firstLoad(){var cs=document.querySelectorAll('#projList .proj');
  cs.forEach(function(c,i){c.style.setProperty('--i',i);c.classList.add('stagger')});
  requestAnimationFrame(function(){requestAnimationFrame(function(){cs.forEach(function(c){c.classList.add('in')})})});})();
if('IntersectionObserver' in window&&!reduce){
  var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('seen');scramble(e.target.querySelector('h2'));rv.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('section > .wrap').forEach(function(w){var r=w.getBoundingClientRect();if(r.top>innerHeight){w.classList.add('reveal');rv.observe(w)}});
}
var fine=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine&&!reduce){
  var hero=document.querySelector('header');
  hero.addEventListener('pointermove',function(e){var b=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-b.left)+'px');hero.style.setProperty('--my',(e.clientY-b.top)+'px')});
  document.getElementById('projList').addEventListener('pointermove',function(e){var c=e.target.closest('.proj');if(!c)return;var b=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-b.left)+'px');c.style.setProperty('--gy',(e.clientY-b.top)+'px')});
}

/* ---------- Terminal ---------- */
var out=$('#termOut'),tin=$('#termIn'),hist=[],hi=0;
var CMDS={
  help:function(){return 'Comandos disponíveis:\n  <b>sobre</b>      quem sou eu\n  <b>projetos</b>   lista os projetos\n  <b>abrir</b> nome  detalhes de um projeto (ex.: abrir fintrack)\n  <b>imersao</b>    Imersão Capacita Java\n  <b>skills</b>     tecnologias\n  <b>demo</b>       vai para a demo de estoque\n  <b>contato</b>    GitHub e LinkedIn\n  <b>tema</b>       alterna claro/escuro\n  <b>clear</b>      limpa a tela'},
  sobre:function(){return 'João Paulo, de Fortaleza/CE.\nCiência da Computação (5º período) e análise de dados na ALECE.\nPassei pela Imersão Capacita Java. Perfil: Software Development & Data Analytics.'},
  imersao:function(){go('sobre');return 'Imersão Capacita Java: Java, Spring Boot, Scrum e Git em equipe.'},
  whoami:function(){return CMDS.sobre()},
  projetos:function(){return PROJECTS.map(function(p){return '<b>'+p.id+'</b>'+new Array(14-p.id.length).join(' ')+esc(p.kind)}).join('\n')+'\n\nUse: abrir nome'},
  ls:function(){return CMDS.projetos()},
  skills:function(){return '<b>dados</b>     Python, pandas, NumPy, SQL, PostgreSQL, Jupyter, Power BI, Excel\n<b>back-end</b>  Java, Spring Boot, Spring Security, Python\n<b>automação</b> Power Automate, Microsoft Forms, Python\n<b>web</b>       HTML, CSS, JavaScript, React\n<b>outros</b>    Git, GitHub, Maven, JUnit 5, Swagger'},
  contato:function(){return 'GitHub:   <a href="'+GH+'" target="_blank" rel="noopener">github.com/joao-arrais7</a>\nLinkedIn: <a href="'+LI+'" target="_blank" rel="noopener">linkedin.com/in/joão-arrais-748095341</a>'},
  github:function(){return CMDS.contato()},linkedin:function(){return CMDS.contato()},
  demo:function(){go('demo');return 'Abrindo a demo de estoque...'},
  estoque:function(){return CMDS.demo()},
  tema:function(){toggleTheme();return 'Tema alterado para '+(document.documentElement.getAttribute('data-theme')==='dark'?'escuro':'claro')+'.'},
  abrir:function(arg){var p=PROJECTS.filter(function(x){return x.id===arg||x.name.toLowerCase().indexOf(arg)>-1})[0];
    if(!arg)return 'Informe o projeto. Opções: '+PROJECTS.map(function(p){return p.id}).join(', ');
    if(!p)return 'Projeto "'+esc(arg)+'" não encontrado. Opções: '+PROJECTS.map(function(p){return p.id}).join(', ');
    openProject(p.id);return 'Abrindo '+esc(p.name)+'...'},
  sudo:function(){return 'Permissão negada. Mas gostei da tentativa.'}
};
function run(raw,quiet){var line=raw.trim();if(!line)return;
  var parts=line.toLowerCase().split(/\s+/),name=parts[0],arg=parts.slice(1).join(' ');
  if(name==='clear'){out.innerHTML='';return}
  var c=document.createElement('div');c.className='cmd';c.textContent=line;out.appendChild(c);
  var o=document.createElement('div');o.className='out';
  o.innerHTML=CMDS[name]?CMDS[name](arg):'Comando "'+esc(name)+'" não encontrado. Digite <b>help</b> para ver a lista.';
  out.appendChild(o);if(!quiet)out.scrollTop=out.scrollHeight}
$('#termForm').addEventListener('submit',function(e){e.preventDefault();var v=tin.value;if(v.trim()){hist.push(v);hi=hist.length}run(v);tin.value=''});
tin.addEventListener('keydown',function(e){
  if(e.key==='ArrowUp'&&hi>0){hi--;tin.value=hist[hi];e.preventDefault()}
  else if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);tin.value=hist[hi]||'';e.preventDefault()}
  else if(e.key==='Tab'&&tin.value){var m=Object.keys(CMDS).concat('clear').filter(function(k){return k.indexOf(tin.value.toLowerCase())===0});if(m.length===1){tin.value=m[0];e.preventDefault()}}});
$('#termTips').innerHTML=['sobre','imersao','projetos','abrir fintrack','contato'].map(function(c){return '<button type="button" data-cmd="'+c+'">'+c+'</button>'}).join('');
$('#termTips').addEventListener('click',function(e){var b=e.target.closest('[data-cmd]');if(b)run(b.dataset.cmd)});
run('help',true);

/* ---------- Busca rápida (Ctrl K) ---------- */
var pal=$('#palette'),palIn=$('#palIn'),palList=$('#palList'),palSel=0,palItems=[];
var ACTIONS=[
  {t:'Ir para Sobre',k:'seção',href:'#sobre'},{t:'Ir para Projetos',k:'seção',href:'#projetos'},
  {t:'Ir para a Demo de estoque',k:'seção',href:'#demo'},{t:'Ir para Skills',k:'seção',href:'#skills'},
  {t:'Ir para Contato',k:'seção',href:'#contato'},
  {t:'Ver código: Controle de Estoque',k:'github',href:'https://github.com/joao-arrais7/Gerenciador_Estoque.py',ext:true},
  {t:'Abrir GitHub',k:'link',href:GH,ext:true},{t:'Abrir LinkedIn',k:'link',href:LI,ext:true},
  {t:'Alternar tema claro/escuro',k:'ação',fn:toggleTheme}
];
function drawPal(){var q=palIn.value.trim().toLowerCase();
  palItems=ACTIONS.filter(function(a){return !q||(a.t+' '+a.k).toLowerCase().indexOf(q)>-1});
  if(palSel>=palItems.length)palSel=Math.max(0,palItems.length-1);
  palList.innerHTML=palItems.length?palItems.map(function(a,i){
    return '<li><a data-i="'+i+'" class="'+(i===palSel?'sel':'')+'" href="'+(a.href||'#projetos')+'"'+(a.ext?' target="_blank" rel="noopener"':'')+'><span>'+esc(a.t)+'</span><small>'+a.k+'</small></a></li>'}).join('')
    :'<li style="padding:14px;color:var(--muted)">Nada encontrado para essa busca.</li>';
  var s=palList.querySelector('.sel');if(s&&s.scrollIntoView)s.scrollIntoView({block:'nearest'})}
function openPal(){palIn.value='';palSel=0;drawPal();if(pal.showModal)pal.showModal();palIn.focus()}
function actPal(a,ev){pal.close();
  if(a.fn){if(ev)ev.preventDefault();a.fn()}
  else if(a.proj){if(ev)ev.preventDefault();openProject(a.proj)}}
palList.addEventListener('click',function(e){var el=e.target.closest('[data-i]');if(el)actPal(palItems[+el.dataset.i],e)});
palIn.addEventListener('input',function(){palSel=0;drawPal()});
palIn.addEventListener('keydown',function(e){
  if(e.key==='ArrowDown'){palSel=Math.min(palItems.length-1,palSel+1);drawPal();e.preventDefault()}
  else if(e.key==='ArrowUp'){palSel=Math.max(0,palSel-1);drawPal();e.preventDefault()}
  else if(e.key==='Enter'){var el=palList.querySelector('.sel');if(el)el.click();e.preventDefault()}});
pal.addEventListener('click',function(e){if(e.target===pal)pal.close()});
$('#palBtn').addEventListener('click',openPal);
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.open?pal.close():openPal()}});

/* ---------- Demo: Controle de Estoque ---------- */
var SEED=[
 ["Monitor LG 24' Full HD","Eletronicos",15,899.90],["Teclado Mecanico Redragon Kumara","Perifericos",30,299.90],
 ["Mouse Logitech MX Master 3","Perifericos",25,499.90],["Headset HyperX Cloud II","Perifericos",20,349.90],
 ["Notebook Dell Inspiron 15","Eletronicos",8,3299.00],["Cadeira Gamer DXRacer Formula","Moveis",10,1899.00],
 ["Webcam Logitech C920 HD","Perifericos",18,459.90],["SSD Kingston A400 480GB","Armazenamento",40,219.90],
 ["Memoria RAM Crucial 16GB DDR4","Armazenamento",35,289.90],["Mousepad Razer Goliathus XL","Perifericos",50,89.90],
 ["Caixa de Som JBL Go 3","Audio",22,199.90],["Impressora HP DeskJet 2776","Perifericos",7,589.00],
 ["Roteador TP-Link Archer C6","Rede",12,219.90],["Pen Drive SanDisk 64GB","Armazenamento",60,49.90],
 ["Suporte Articulado para Monitor","Moveis",14,159.90],["Processador Intel Core i5-12400","Eletronicos",9,1099.00],
 ["Fonte Corsair 650W 80 Plus","Eletronicos",11,469.90],["Gabinete NZXT H510","Eletronicos",6,599.90],
 ["Cooler DeepCool Gammaxx 400","Eletronicos",17,129.90]];
var LOW=10,items=[],nextId=1,selId=null,sortK='id',sortDir=1,delArmed=false,logs=[];
var brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
var num=new Intl.NumberFormat('pt-BR');
function seed(){items=SEED.map(function(r,i){return{id:i+1,nome:r[0],cat:r[1],qtd:r[2],preco:r[3]}});nextId=items.length+1;selId=null}
function addLog(m){var d=new Date(),p=function(n){return(n<10?'0':'')+n};
  logs.unshift('['+d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())+'] '+m);
  $('#log').innerHTML=logs.map(function(l){return esc(l).replace(/(INSERCAO|ATUALIZACAO|EXCLUSAO|SISTEMA)/,'<b>$1</b>')}).join('\n')}
function msg(t,ok){var m=$('#formMsg');m.textContent=t;m.className=ok?'ok':''}
function readForm(){
  var nome=$('#fNome').value.trim(),cat=$('#fCat').value.trim(),q=$('#fQtd').value.trim(),p=$('#fPreco').value.trim().replace(/\./g,function(d,i,s){return s.indexOf(',')>-1?'':'.'}).replace(',','.');
  if(!nome){msg('Informe o nome do produto.');$('#fNome').focus();return null}
  if(!/^\d+$/.test(q)){msg('Quantidade deve ser um número inteiro, sem sinal.');$('#fQtd').focus();return null}
  var preco=Number(p);if(p===''||!isFinite(preco)||preco<0){msg('Preço inválido. Use um número, como 49,90.');$('#fPreco').focus();return null}
  return{nome:nome,cat:cat||'Sem categoria',qtd:parseInt(q,10),preco:Math.round(preco*100)/100}}
function clearForm(){['#fNome','#fCat','#fQtd','#fPreco'].forEach(function(s){$(s).value=''});selId=null;disarm();syncForm();msg('')}
function disarm(){delArmed=false;$('#bDel').textContent='Excluir'}
function syncForm(){var on=selId!==null;$('#bUpd').disabled=!on;$('#bDel').disabled=!on;$('#bAdd').disabled=on;
  $('#formTitle').textContent=on?'Editando produto #'+selId:'Novo produto'}
function renderStock(){
  var q=$('#stockSearch').value.trim().toLowerCase();
  var rows=items.filter(function(i){return !q||(i.nome+' '+i.cat).toLowerCase().indexOf(q)>-1})
    .sort(function(a,b){var x=a[sortK],y=b[sortK];return(typeof x==='string'?x.localeCompare(y,'pt-BR'):x-y)*sortDir});
  $('#stockBody').innerHTML=rows.length?rows.map(function(i){
    return '<tr data-id="'+i.id+'" class="'+(i.id===selId?'sel':'')+'" tabindex="0"><td>'+i.id+'</td><td>'+esc(i.nome)+'</td><td>'+esc(i.cat)+'</td><td class="n">'+num.format(i.qtd)+(i.qtd<LOW?'<span class="pill">baixo</span>':'')+'</td><td class="n">'+brl.format(i.preco)+'</td></tr>'}).join('')
    :'<tr><td colspan="5" style="color:var(--muted);cursor:default">Nenhum produto. Cadastre um ou restaure os dados de exemplo.</td></tr>';
  var units=0,val=0,low=0,cats={};
  items.forEach(function(i){units+=i.qtd;val+=i.qtd*i.preco;if(i.qtd<LOW)low++;cats[i.cat]=(cats[i.cat]||0)+i.qtd});
  $('#kpis').innerHTML=[['Produtos cadastrados',num.format(items.length)],['Unidades em estoque',num.format(units)],['Valor total em estoque',brl.format(val)],['Estoque baixo (menos de '+LOW+')',num.format(low)]]
    .map(function(k){return '<div class="kpi"><small>'+k[0]+'</small><b>'+k[1]+'</b></div>'}).join('');
  var arr=Object.keys(cats).map(function(c){return[c,cats[c]]}).sort(function(a,b){return b[1]-a[1]});
  var max=arr.length?arr[0][1]:1;
  $('#chart').innerHTML=arr.length?arr.map(function(c){return '<div class="bar-row"><span title="'+esc(c[0])+'">'+esc(c[0])+'</span><div class="bar"><i style="width:'+(max?c[1]/max*100:0)+'%"></i></div><span>'+num.format(c[1])+'</span></div>'}).join('')
    :'<p style="color:var(--muted);font-size:.88rem">Sem dados para o gráfico.</p>';
  $('#catList').innerHTML=Object.keys(cats).map(function(c){return '<option value="'+esc(c)+'">'}).join('');
}
function selectRow(id){var i=items.filter(function(x){return x.id===id})[0];if(!i)return;selId=id;disarm();
  $('#fNome').value=i.nome;$('#fCat').value=i.cat;$('#fQtd').value=i.qtd;$('#fPreco').value=i.preco.toFixed(2).replace('.',',');
  syncForm();msg('');renderStock()}
$('#stockBody').addEventListener('click',function(e){var tr=e.target.closest('tr[data-id]');if(tr)selectRow(+tr.dataset.id)});
$('#stockBody').addEventListener('keydown',function(e){if(e.key==='Enter'){var tr=e.target.closest('tr[data-id]');if(tr)selectRow(+tr.dataset.id)}});
document.querySelectorAll('th[data-k]').forEach(function(th){th.addEventListener('click',function(){var k=th.dataset.k;if(sortK===k)sortDir=-sortDir;else{sortK=k;sortDir=1}renderStock()})});
$('#stockSearch').addEventListener('input',renderStock);
$('#stockForm').addEventListener('submit',function(e){e.preventDefault();if(selId!==null)return;var d=readForm();if(!d)return;
  d.id=nextId++;items.push(d);addLog('INSERCAO - Produto "'+d.nome+'" (Qtd: '+d.qtd+') cadastrado com sucesso.');
  clearForm();msg('Produto cadastrado.',true);renderStock()});
$('#bUpd').addEventListener('click',function(){var d=readForm();if(!d)return;var i=items.filter(function(x){return x.id===selId})[0];if(!i)return;
  i.nome=d.nome;i.cat=d.cat;i.qtd=d.qtd;i.preco=d.preco;
  addLog('ATUALIZACAO - Produto "'+d.nome+'" alterado (Nova Qtd: '+d.qtd+', Novo Preco: '+d.preco.toFixed(2)+').');
  clearForm();msg('Produto atualizado.',true);renderStock()});
$('#bDel').addEventListener('click',function(){
  if(!delArmed){delArmed=true;$('#bDel').textContent='Confirmar';msg('Clique em Confirmar para excluir o produto #'+selId+'.');return}
  var i=items.filter(function(x){return x.id===selId})[0];items=items.filter(function(x){return x.id!==selId});
  if(i)addLog('EXCLUSAO - Produto "'+i.nome+'" removido do sistema.');
  clearForm();msg('Produto excluído.',true);renderStock()});
$('#bClr').addEventListener('click',function(){clearForm();renderStock()});
$('#bReset').addEventListener('click',function(){seed();clearForm();addLog('SISTEMA - Dados de exemplo restaurados (19 produtos).');renderStock()});
seed();addLog('SISTEMA - Demo iniciada com 19 produtos de exemplo.');syncForm();renderStock();
})();