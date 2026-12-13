{
const D = window.DATA;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TYPES = {sc:'השלמת משפטים', rs:'ניסוח מחדש', rc:'הבנת הנקרא', ls:'האזנה', wf:'יצירת מילה', gr:'דקדוק בהקשר'};
const INSTR = {
  sc:'בחרו את המילה או הביטוי שמשלימים את המשפט בצורה המתאימה ביותר.',
  rs:'בחרו את המשפט שמשמעותו הקרובה ביותר למשפט הנתון.',
  rc:'קראו את הקטע וענו על השאלה לפיו.',
  talk:'האזינו לקטע וענו על השאלה.',
  cont:'האזינו לקטע ובחרו את ההמשך המתאים ביותר.',
  wf:'הקלידו את המילה החסרה – בצורה הנכונה של המילה שבסוגריים (אותיות בלבד).',
  gr:'בחרו את התשובה הנכונה מבחינה דקדוקית.'
};

/* ---------- question bank ---------- */
const BANK = {};
D.sc.forEach((x,i)=>BANK['sc'+i]={id:'sc'+i,t:'sc',p:x[0],o:x[1],a:x[2]-1,e:x[3]});
D.rs.forEach((x,i)=>BANK['rs'+i]={id:'rs'+i,t:'rs',p:x[0],o:x[1],a:x[2]-1,e:x[3]});
D.rc.forEach(ps=>ps.qs.forEach((x,i)=>BANK[ps.id+'_'+i]={id:ps.id+'_'+i,t:'rc',pid:ps.id,p:x[0],o:x[1],a:x[2]-1,e:x[3]}));
D.ls.forEach((x,i)=>BANK['ls'+i]={id:'ls'+i,t:'ls',k:x.k,lines:x.lines,p:x.q,o:x.o,a:x.a-1,e:x.e});
D.wf.forEach((x,i)=>BANK['wf'+i]={id:'wf'+i,t:'wf',p:x[0],root:x[1],acc:x[2],e:x[3]});
D.gr.forEach((x,i)=>BANK['gr'+i]={id:'gr'+i,t:'gr',p:x[0],o:x[1],a:x[2]-1,e:x[3]});
const PASS = {}; D.rc.forEach(p=>PASS[p.id]=p);
const BASE = D.base || {};
Object.values(BANK).forEach(q=>{ const n = q.t==='rc' ? D.rc.findIndex(p=>p.id===q.pid) : +q.id.replace(/\D/g,''); q.lv = (BASE[q.t]!=null && n >= BASE[q.t]) ? 2 : 1; });
const idsOf = t => Object.keys(BANK).filter(k=>BANK[k].t===t);
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2,'0');
const today = () => { const d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
const dayNum = s => Math.round(Date.parse(s+'T00:00:00Z')/864e5);

const short = s => { const p=s.split('-'); return (+p[2])+'.'+(+p[1]); };
const WD = ['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
const wd = s => WD[new Date(s+'T12:00:00').getDay()];

/* ---------- plan ---------- */
/* ---------- personal goal + daily plan ---------- */
const ADV = () => !!(S.goal && S.goal.target >= 110);
const addDays = (s, n) => { const d = new Date(s+'T12:00:00'); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
function planFor(){
  const g = S.goal; if (!g || !g.date) return [];
  const out = [], total = dayNum(g.date) - dayNum(g.start);
  for (let k = 0; k < total; k++){
    const d = addDays(g.start, k), left = total - k;
    let name, tasks;
    if (left === 1){ name = 'חזרה קלה ומנוחה'; tasks = [['cards',10,'כרטיסיות: רק חזרה'],['quiz',10,'בוחן מילים'],['tips',5,'רשימת יום הבחינה'],['rest',0,'ללכת לישון מוקדם']]; }
    else if ((left === 7 || left === 3) && k > 0){ name = 'סימולציה מלאה'; tasks = [['sim',46,'סימולציה מלאה בתנאי זמן (יום ארוך מהרגיל)'],['p:wrong',10,'לעבור על הטעויות מהסימולציה']]; }
    else if (k % 3 === 2){ name = 'חצי סימולציה'; tasks = [['cards',8,'כרטיסיות'],['sim2',29,'חצי סימולציה בתנאי זמן']]; }
    else if (k % 3 === 0){ name = 'מילים והשלמת משפטים'; tasks = [['cards',10,'כרטיסיות: חזרה ומילים חדשות'],['p:sc',10,'השלמת משפטים'],[k % 2 ? 'p:wf' : 'p:gr',10, k % 2 ? 'יצירת מילה' : 'דקדוק בהקשר']]; }
    else { name = 'קריאה וחיזוק'; tasks = [['cards',10,'כרטיסיות'],['p:rc',12,'קטע קריאה'],['p:weak',8,'תרגול בנושא החלש ביותר']]; }
    if (left > 1 && !['sim','sim2'].includes(tasks[1][0])){
      if (g.mins >= 45) tasks.push(['match',5,'משחק התאמה'], ['p:wrong',10,'מחברת טעויות']);
      if (g.mins >= 60) tasks.push(['p:rs',10,'ניסוח מחדש']);
      if (g.mins <= 20) tasks.pop();
    }
    out.push({d, name, tasks});
  }
  return out;
}
const GOLABEL = {tips:'לטיפים',cards:'התחל',quiz:'התחל',match:'שחק',sim:'התחל',sim2:'התחל',rest:''};

/* ---------- state ---------- */
const blank = () => ({v:{}, q:{}, plan:{}, sims:[], log:{}, nw:{}, mg:{best:0,games:0}, rate:0.9, updated:0});
let S = blank();
const LS = 'amirnet100-v1';
try { const t = localStorage.getItem(LS); if (t) S = Object.assign(blank(), JSON.parse(t)); } catch(e) {}
let saving = false, again = false, saveT = 0;
function save(){
  S.updated = Date.now();
  try { localStorage.setItem(LS, JSON.stringify(S)); } catch(e) {}
  clearTimeout(saveT); saveT = setTimeout(push, 1200);
}
async function push(){
  if (!token) return;
  if (saving) { again = true; return; }
  saving = true;
  try { await rpc('am_put', {p_token:token, p_state:S, p_updated:S.updated}); setSync('מסונכרן · '+(acct||'')); }
  catch(e) { handleSyncError(e); }
  saving = false;
  if (again) { again = false; push(); }
}
/* Supabase RPC: the database only exposes these account functions; the tables themselves are closed */
const CFG = window.AMIRNET_CONFIG || {};
async function rpc(name, args){
  const r = await fetch(CFG.supabaseUrl+'/rest/v1/rpc/'+name, {method:'POST', headers:{apikey:CFG.supabaseKey, 'Content-Type':'application/json'}, body:JSON.stringify(args)});
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch(e) {}
  if (!r.ok) throw new Error((j && j.message) || ('http_'+r.status));
  return j;
}
const TK = 'amirnet100-token', AK = 'amirnet100-user', SK = 'amirnet100-skip';
let token = null, acct = null;
try { token = localStorage.getItem(TK); acct = localStorage.getItem(AK); } catch(e) {}
const skipLogin = () => { try { return localStorage.getItem(SK)==='1'; } catch(e) { return false; } };
const ERR = {bad_login:'שם משתמש או סיסמה שגויים', user_exists:'שם המשתמש הזה כבר תפוס', bad_username:'שם משתמש: 3–30 תווים, אותיות באנגלית, ספרות או _ . -', short_password:'הסיסמה צריכה להיות לפחות 6 תווים', bad_session:'צריך להתחבר מחדש'};
const errText = e => ERR[e.message] || 'אין חיבור לשרת. נסו שוב.';
function handleSyncError(e){
  if (e.message==='bad_session'){ token=null; acct=null; try{localStorage.removeItem(TK);localStorage.removeItem(AK);}catch(x){} setAcct(); toast('צריך להתחבר מחדש'); go('login'); }
  else setSync('לא מסונכרן כרגע');
}
async function pullRemote(){
  setSync('מסתנכרן…');
  const d = await rpc('am_get', {p_token:token});
  acct = d.username; try { localStorage.setItem(AK, acct); } catch(e) {}
  if (d.updated > S.updated && d.state && Object.keys(d.state).length){
    S = Object.assign(blank(), d.state);
    try { localStorage.setItem(LS, JSON.stringify(S)); } catch(e) {}
    if (!sess && !sim && !cards && !quiz) render();
  } else if (S.updated > d.updated) { await push(); }
  setAcct(); setSync('מסונכרן · '+acct);
  loadLists();
}
function setAcct(){ const b=$('#acct'); if(!b) return; b.textContent = token ? 'יציאה' : 'כניסה'; b.dataset.act = token ? 'logout' : 'showlogin'; if(!token) setSync('שומר רק במכשיר הזה'); }
const setSync = t => { const el=$('#sync'); if (el) el.textContent = t; };

/* ---------- vocab ---------- */
const V = D.vocab;
const INT = [0,1,2,3,5,8];
/* word decks: the built-in list plus private lists that come with the user's account */
const CORE = V.length, DECKS = {}, DECKMETA = [], DECKORDER = {};
let decksState = 'none';
const deck = () => (S.deck && (S.deck==='all' || S.deck==='core' || DECKS[S.deck])) ? S.deck : 'all';
const inDeck = i => { const d = deck(); return d==='all' ? true : d==='core' ? i < CORE : DECKS[d].has(i); };
const deckIdx = () => DECKORDER[deck()] ? DECKORDER[deck()].slice() : V.map((x,i)=>i).filter(inDeck);
async function loadLists(){
  if (!token || decksState==='loading' || decksState==='ok') return;
  decksState = 'loading';
  try {
    const lists = await rpc('am_my_wordlists', {p_token:token}) || [];
    for (const l of lists){
      if (DECKS[l.id] || !l.words || !l.words.file) continue;
      const b64 = await (await fetch(l.words.file+'?v=1')).text();
      const raw = Uint8Array.from(atob(b64.trim()), c=>c.charCodeAt(0)), keyRaw = Uint8Array.from(atob(l.words.key), c=>c.charCodeAt(0));
      const key = await crypto.subtle.importKey('raw', keyRaw, 'AES-GCM', false, ['decrypt']);
      const plain = await crypto.subtle.decrypt({name:'AES-GCM', iv:raw.slice(0,12)}, key, raw.slice(12));
      const words = JSON.parse(new TextDecoder().decode(plain));
      const byW = {}; V.forEach((x,i)=>{ byW[x.w.toLowerCase()] = i; });
      const set = new Set(), order = [];
      words.forEach(([w,h])=>{ const k = w.toLowerCase(); if (k in byW) { order.push(byW[k]); set.add(byW[k]); } else { V.push({w, h, c:'', lv:3, deck:l.id}); byW[k] = V.length-1; set.add(V.length-1); order.push(V.length-1); } });
      DECKS[l.id] = set; DECKORDER[l.id] = order; DECKMETA.push({id:l.id, title:l.title, n:set.size});
    }
    decksState = 'ok';
  } catch(e) { decksState = 'error'; }
  if (route==='words' || route==='today') render();
}
const newDay = () => { const m = (S.goal&&S.goal.mins)||30; return m<=20?20:m<=30?30:m<=45?40:50; };
const vstat = w => { const r=S.v[w]; if(!r) return 'n'; return r.b>=3 ? 'k' : 'l'; };
function vcounts(){ let n=0,l=0,k=0; V.forEach(x=>{const s=vstat(x.w); if(s==='n')n++; else if(s==='l')l++; else k++;}); return {n,l,k}; }
function dueList(){ const td=dayNum(today()); return V.map((x,i)=>i).filter(i=>{const r=S.v[V[i].w]; return r && r.d<=td && inDeck(i);}); }
function newLeft(){ return Math.max(0, newDay()-(S.nw[today()]||0)); }
/* new words in study order: basic words first, or basic and advanced interleaved when aiming at 110+ */
function freshOrder(){
  if (DECKORDER[deck()]) return DECKORDER[deck()].filter(i=>!S.v[V[i].w]);
  const a = [], b = []; V.forEach((x,i)=>{ if (!S.v[x.w] && inDeck(i)) (x.lv===2 ? b : a).push(i); });
  if (!ADV()) return a.concat(b);
  const out = []; while (a.length || b.length){ if (b.length) out.push(b.shift()); if (a.length) out.push(a.shift()); } return out;
}

/* ---------- stats ---------- */
const bump = () => { S.log[today()] = (S.log[today()]||0)+1; };
function streak(){ let n=0; const d=new Date(); if (!S.log[today()]) d.setDate(d.getDate()-1); for(;;){ const k=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); if (S.log[k]) { n++; d.setDate(d.getDate()-1); } else return n; } }
function record(id, ok){
  const r = S.q[id] || (S.q[id]={n:0,c:0,l:0});
  r.n++; if (ok) r.c++; r.l = ok?1:0;
  S.log[today()] = (S.log[today()]||0)+1;
}
function tstat(t){ let n=0,c=0,seen=0; const all=idsOf(t); all.forEach(id=>{const r=S.q[id]; if(r){n+=r.n;c+=r.c;seen++;}}); return {n,c,seen,total:all.length,pct:n?Math.round(c/n*100):null}; }
const wrongIds = () => Object.keys(S.q).filter(id=>BANK[id] && S.q[id].l===0);
function weakest(){
  const ts = ['sc','rs','rc','ls','wf','gr'].map(t=>({t,s:tstat(t)}));
  const tried = ts.filter(x=>x.s.n>=3);
  if (tried.length) return tried.sort((a,b)=>a.s.pct-b.s.pct)[0].t;
  return ts.sort((a,b)=>a.s.n-b.s.n)[0].t;
}
function completeTask(go){
  const day = planFor().find(p=>p.d===today()); if(!day) return;
  const k = day.tasks.findIndex((t,i)=>t[0]===go && !S.plan[day.d+'#'+i]);
  if (k>=0) S.plan[day.d+'#'+k] = 1;
}
function dayState(p){ const n=p.tasks.length; const d=p.tasks.filter((t,i)=>S.plan[p.d+'#'+i]).length; return d===0?'':(d===n?'full':'half'); }
function band(p){ return p<35?'מתחת ל-85':p<55?'85–99':p<72?'100–119':p<88?'120–133':'134 ומעלה'; }

/* ---------- audio ---------- */
let tts = null, audioMode = ('speechSynthesis' in window) ? 'web' : 'none', playingId = null;
async function play(q){
  playingId = q.id; paintPlay();
  const lines = q.lines.map(l=>({text:l[1], voice:l[0]==='A'?'buttery':'airy', language:'en', rate:S.rate}));
  try {
    if (tts) { await tts.speak(lines, {rate:S.rate}); }
    else if (audioMode==='web') {
      speechSynthesis.cancel();
      await new Promise(res=>{ lines.forEach((l,i)=>{ const u=new SpeechSynthesisUtterance(l.text); u.lang='en-US'; u.rate=S.rate; u.pitch=l.voice==='buttery'?1:1.35; if(i===lines.length-1){u.onend=res;u.onerror=res;} speechSynthesis.speak(u); }); });
    }
  } catch(e) { if (e && e.code==='not_granted') { tts=null; } }
  playingId = null; paintPlay();
}
function say(text){ try { if (!window.speechSynthesis) return toast('אין הקראה בדפדפן הזה'); speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g,', ').replace(/\.\.\./g,' ')); u.lang='en-US'; u.rate=0.85; speechSynthesis.speak(u); } catch(e) {} }
function paintPlay(){ document.querySelectorAll('[data-act=play]').forEach(b=>{ if(b.dataset.used) return; b.textContent = playingId===b.dataset.id ? '◼ מושמע…' : '▶ השמעת הקטע'; }); }

/* ---------- session prep ---------- */
function prep(id){
  const q = Object.assign({}, BANK[id]);
  if (q.o){ const ord = shuffle(q.o.map((_,i)=>i)); q.o = ord.map(k=>BANK[id].o[k]); q.a = ord.indexOf(BANK[id].a); q.oi = ord; }
  return q;
}
function pickIds(t, n, avoid){
  const adv = ADV();
  const score = id => { const r=S.q[id], lv=BANK[id].lv; return (!r?0:(r.l===0?1:2+r.c/r.n)) + Math.random()*0.9 + (lv===2 ? (adv?-0.6:1.5) : 0); };
  return idsOf(t).filter(id=>!(avoid&&avoid.has(id))).sort((a,b)=>score(a)-score(b)).slice(0,n);
}
function pickPassage(){
  const adv = ADV();
  return D.rc.map((p,k)=>({p, s:p.qs.reduce((a,_,i)=>a+((S.q[p.id+'_'+i]||{}).n||0),0)*3 + Math.random() + ((k>=(BASE.rc||99)) ? (adv?-2:4) : 0)})).sort((a,b)=>a.s-b.s)[0].p;
}

/* ---------- runtime sessions ---------- */
let editingGoal = false;
let match = null, mTimer = 0, mRO = null, drag = null;
let sess = null, cards = null, quiz = null, sim = null, simTimer = 0, confirmReset = false, wsearch = '';

function startPractice(key){
  let t = key, items;
  if (key==='weak') t = weakest();
  if (key==='wrong'){
    items = shuffle(wrongIds()).slice(0,10);
    if (!items.length) { toast('אין כרגע טעויות פתוחות – כל הכבוד!'); return; }
    t = 'mix';
  } else if (t==='rc'){ const p=pickPassage(); items = p.qs.map((_,i)=>p.id+'_'+i); }
  else items = pickIds(t, t==='ls'||t==='wf'?6:8);
  sess = {key, t, items:items.map(prep), i:0, ans:{}, ok:0, done:false};
  go('practice');
}

/* ---------- rendering helpers ---------- */
const VMAP = {}, STOP = new Set(['because','until','while','since','once','though','also','such','well','than','then','more','most','only','even']);
V.forEach((x,i)=>x.w.split(/\s*\/\s*/).forEach(p=>{ p=p.trim().toLowerCase(); if (/^[a-z]+$/.test(p) && p.length>3 && !STOP.has(p) && !(p in VMAP)) VMAP[p]=i; }));
function vlook(w){ w=w.toLowerCase(); if (w in VMAP) return VMAP[w];
  for (const [suf,add] of [['ies','y'],['ied','y'],['es',''],['s',''],['ed',''],['ed','e'],['d',''],['ing',''],['ing','e']]) if (w.endsWith(suf)){ const b=w.slice(0,-suf.length)+add; if (b.length>2 && b in VMAP) return VMAP[b]; }
  return -1; }
function wrap(text){ return String(text).split(/([A-Za-z]+)/).map((t,i)=>{ if (i%2===0) return esc(t); const k=vlook(t); return k<0 ? esc(t) : '<span class="vw" data-v="'+k+'">'+esc(t)+'</span>'; }).join(''); }
function stemHTML(q){
  let s = wrap(q.p).replace('____','<span class="blank"></span>');

  if (q.t==='wf') s += ' <span class="root">('+esc(q.root)+')</span>';
  return '<p class="stem en" dir="ltr">'+s+'</p>';
}
function audioHTML(q, mode, answered){
  const used = mode==='sim' && sim.plays[q.id];
  const noAudio = !tts && audioMode==='none';
  const showT = noAudio || (mode!=='sim' && answered) || (mode==='sim' && sim.done);
  return '<div class="audio">'
    + (noAudio ? '<span class="muted">השמע לא זמין בדפדפן הזה – קראו את התמליל.</span>'
       : '<button class="btn" data-act="play" data-id="'+q.id+'" '+(used?'disabled data-used="1"':'')+'>'+(used?'הקטע הושמע':'▶ השמעת הקטע')+'</button>')
    + (mode!=='sim' && !noAudio ? '<label class="row">מהירות <select id="rate">'+[[0.8,'איטית'],[0.9,'רגילה-איטית'],[1,'רגילה']].map(r=>'<option value="'+r[0]+'"'+(S.rate==r[0]?' selected':'')+'>'+r[1]+'</option>').join('')+'</select></label>' : '')
    + (mode==='sim' && !used && !noAudio ? '<span class="muted">בסימולציה – השמעה אחת בלבד</span>' : '')
    + '</div>'
    + (showT ? '<details '+(noAudio?'open':'')+'><summary>תמליל</summary><div class="en" dir="ltr">'+q.lines.map(l=>'<p>'+(q.lines.length>1?'<b>'+l[0]+':</b> ':'')+wrap(l[1])+'</p>').join('')+'</div></details>' : '');
}
function questionHTML(q, chosen, mode){
  let h = '';
  if (q.t==='rc'){ const p=PASS[q.pid]; h += '<article class="passage en" dir="ltr"><h3>'+esc(p.title)+'</h3>'+p.text.map((t,i)=>'<p><span class="pn">('+(i+1)+')</span> '+wrap(t)+'</p>').join('')+'</article>'; }
  if (q.t==='ls') h += audioHTML(q, mode, chosen!=null);
  h += '<p class="instr">'+INSTR[q.t==='ls'?q.k:q.t]+(q.t!=='ls'&&mode!=='review'?' <span class="hint">· הקישו על מילה מסומנת לפירוש</span>':'')+'</p>' + stemHTML(q);
  const answered = mode==='practice' && chosen!=null;
  if (q.t==='wf'){
    const val = chosen!=null ? String(chosen) : '';
    h += '<div class="row"><input class="wfin" id="wfin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type here" value="'+esc(val)+'" '+(answered?'disabled':'')+'>'
      + (mode==='practice' && !answered ? '<button class="btn" data-act="wfcheck">בדיקה</button>' : '') + '</div>';
  } else {
    h += '<div class="opts" dir="ltr">'+q.o.map((o,k)=>{
      let c = '';
      if (mode==='practice' && answered) c = k===q.a?'ok':(k===chosen?'no':'');
      else if (mode==='review') c = k===q.a?'ok':(k===chosen?'no':'');
      else if (k===chosen) c = 'sel';
      return '<button class="opt '+c+'" data-act="pick" data-k="'+k+'" '+(answered||mode==='review'?'disabled':'')+'><span class="bub">'+(k+1)+'</span><span class="en">'+esc(o)+'</span></button>';
    }).join('')+'</div>';
  }
  if (answered || mode==='review') h += feedbackHTML(q, chosen);
  return h;
}
const isRight = (q, ch) => q.t==='wf' ? q.acc.includes(String(ch||'').trim().toLowerCase()) : ch===q.a;
const X = window.EXPLAIN || {};
function gloss(q, k){ const x = X[q.id]; if (!x) return ''; if (x.t) return x.t[q.o[k]] || ''; if (x.g) return x.g[q.oi ? q.oi[k] : k] || ''; return ''; }
function feedbackHTML(q, ch){
  const ok = isRight(q, ch), x = X[q.id] || {}, none = ch==null || ch==='' || ch===-1;
  let h = '<div class="fb '+(ok?'ok':'no')+'"><b class="fbh">'+(ok?'✓ נכון!':(none?'לא נענתה':'✗ לא נכון'))+'</b>';
  if (q.t==='wf'){
    if (!ok) h += '<p class="fbl">'+(none?'':'כתבת: <bdi dir="ltr" class="en">'+esc(ch)+'</bdi> · ')+'התשובה: <bdi dir="ltr" class="en">'+esc(q.acc[0])+'</bdi></p>';
    if (x.tr) h += '<p class="fbl"><span class="k">תרגום</span>'+esc(x.tr)+'</p>';
    if (x.pos) h += '<p class="fbl"><span class="k">מה צריך כאן</span>'+esc(x.pos)+'</p>';
    return h + '<p class="fbl"><span class="k">ההסבר</span>'+esc(q.e)+'</p></div>';
  }
  if (x.tr) h += '<p class="fbl"><span class="k">'+(q.t==='ls'?'בעברית':q.t==='rc'?'השאלה בעברית':'תרגום')+'</span>'+esc(x.tr)+'</p>';
  h += '<p class="fbl"><span class="k">למה</span>'+esc(q.e)+'</p>';
  if (x.g || x.t){
    h += '<div class="oex"><span class="k">כל האפשרויות</span>'+q.o.map((o,k)=>{
      const c = k===q.a ? 'ok' : (k===ch ? 'no' : '');
      return '<div class="oe '+c+'"><span class="m">'+(k===q.a?'✓':(k===ch?'✗':'·'))+'</span><span><span dir="ltr" class="en oen">'+(k+1)+'. '+esc(o)+'</span><span class="gl">'+esc(gloss(q,k))+'</span></span></div>';
    }).join('')+'</div>';
  }
  return h + '</div>';
}

/* ---------- views ---------- */
function goalForm(){
  const g = S.goal || {}, min = addDays(today(), 1);
  const opt = (v, cur, lbl) => '<option value="'+v+'"'+(+cur===v?' selected':'')+'>'+lbl+'</option>';
  return '<form id="goalf" class="card" style="display:grid;gap:12px;max-width:520px">'
    + '<h2 style="margin:0">'+(g.date?'שינוי היעד':'מגדירים יעד חדש')+'</h2>'
    + '<p class="muted" style="margin:0">התוכנית היומית נבנית לפי התאריך, הציון והזמן שלך.</p>'
    + '<label>תאריך המבחן<input class="search" type="date" id="gdate" min="'+min+'" value="'+esc(g.date && dayNum(g.date)>dayNum(today()) ? g.date : '')+'" required></label>'
    + '<label>ציון יעד<select class="search" id="gtarget">'+[[100,'100 – בסיסי'],[110,'110'],[115,'115'],[120,'120 – מתקדמים א׳'],[134,'134 – פטור']].map(x=>opt(x[0], g.target||115, x[1])).join('')+'</select></label>'
    + '<label>זמן לימוד ביום<select class="search" id="gmins">'+[[20,'20 דקות'],[30,'חצי שעה'],[45,'45 דקות'],[60,'שעה']].map(x=>opt(x[0], g.mins||30, x[1])).join('')+'</select></label>'
    + '<div class="row"><button class="btn" type="submit">שמירה ובניית תוכנית</button>'+(g.date && editingGoal ? '<button class="btn ghost" type="button" data-act="cancelgoal">ביטול</button>' : '')+'</div></form>';
}
function vToday(){
  const td = today(), g = S.goal;
  const vc = vcounts(); const lastSim = S.sims[S.sims.length-1];
  const allQ = Object.values(S.q).reduce((a,r)=>({n:a.n+r.n,c:a.c+r.c}),{n:0,c:0});
  let h = '';
  const left = g && g.date ? dayNum(g.date)-dayNum(td) : -1;
  if (!g || !g.date || left < 0 || editingGoal){
    h += '<h1>'+(lastSim||allQ.n ? 'ממשיכים ליעד הבא' : 'ברוכים הבאים לאמירנט 100')+'</h1>'
      + (g && g.date && left < 0 ? '<p>תאריך המבחן הקודם עבר. הגדירו תאריך חדש, והתוכנית תיבנה מחדש – ההתקדמות שלך נשמרת.</p>' : '<p class="muted">קובעים תאריך מבחן, ציון יעד וזמן ביום – והמערכת בונה תוכנית יומית עד המבחן.</p>')
      + goalForm();
  } else {
    const plan = planFor(), day = plan.find(p=>p.d===td);
    const win = plan.filter(p=>dayNum(p.d)>=dayNum(td)-2).slice(0, 12);
    h += '<section class="hero"><div class="big"><div><b>'+left+'</b><span>'+(left===1?'יום לבחינה':left===0?'יום הבחינה':'ימים לבחינה')+'</span></div></div><div>'
      + '<h1>'+(left===0 ? 'בהצלחה בבחינה!' : day ? 'היום: '+esc(day.name) : 'תוכנית ההכנה שלך')+'</h1>'
      + '<p class="muted">יעד: '+g.target+' בסולם האמירנט · '+g.mins+' דקות ביום · בחינה ביום '+wd(g.date)+', '+short(g.date)+(ADV()?' · כולל רמה מתקדמת':'')+'</p>'
      + '<div class="days" aria-label="ימי התוכנית">'+win.map(p=>'<div class="day '+dayState(p)+(p.d===td?' now':'')+'"><i></i>'+short(p.d)+'</div>').join('')+(dayNum(g.date)-dayNum(td)<=12?'<div class="day exam'+(td===g.date?' now':'')+'"><i></i>'+short(g.date)+'</div>':'')+'</div>'
      + '</div></section>';
    if (left===0){
      h += '<div class="zone"><h3>לפני שנכנסים לבחינה</h3><ul class="tips"><li>תעודה מזהה ואישור זימון.</li><li>לענות על כל שאלה – שאלה בלי תשובה נחשבת טעות, אז תמיד לנחש.</li><li>שאלה שנראית קשה היא בדרך כלל סימן שהלך לך טוב עד עכשיו.</li><li>לעקוב אחרי השעון של כל פרק, ולא להיתקע על שאלה אחת.</li></ul></div>';
    } else if (day){
      const mins = day.tasks.reduce((a,t)=>a+t[1],0);
      h += '<h2>המשימות של היום <span class="muted" style="font-size:15px;font-weight:400">· בערך '+mins+' דקות</span></h2><ul class="tasks">'
        + day.tasks.map((t,i)=>{ const done=S.plan[day.d+'#'+i]; const go=t[0]; const lbl = go==='p:weak' ? t[2]+' ('+TYPES[weakest()]+')' : t[2];
          const btn = go==='rest' ? '' : '<button class="btn sm '+(done?'ghost':'')+'" data-act="go" data-go="'+go+'">'+(GOLABEL[go]||'התחל')+'</button>';
          return '<li class="'+(done?'done':'')+'"><span class="t">'+(t[1]?t[1]+' דק׳':'')+'</span><span class="lbl">'+esc(lbl)+'</span><span class="row">'+btn+'<button class="chk" data-act="toggle" data-k="'+day.d+'#'+i+'" aria-label="סמן כבוצע"></button></span></li>'; }).join('')
        + '</ul><p class="muted" style="font-size:14px;margin-top:8px">משימה מסתמנת לבד כשמסיימים סבב מהסוג שלה. אפשר גם לסמן ידנית.</p>';
    }
  }

  h += '<h2>איפה אתה עומד</h2><div class="grid">'
    + '<div class="card"><h3>אוצר מילים</h3><p style="font-size:28px;font-weight:700;margin:0">'+vc.k+' <span class="muted" style="font-size:16px">/ '+V.length+' נלמדו</span></p><p class="muted">'+vc.l+' בתהליך · '+dueList().length+' לחזרה היום</p></div>'
    + '<div class="card"><h3>שאלות שפתרת</h3><p style="font-size:28px;font-weight:700;margin:0">'+allQ.n+' <span class="muted" style="font-size:16px">'+(allQ.n?'· '+Math.round(allQ.c/allQ.n*100)+'% הצלחה':'')+'</span></p><p class="muted">הנושא לחיזוק: '+TYPES[weakest()]+'</p></div>'
    + '<div class="card"><h3>רצף ימי לימוד</h3><p style="font-size:28px;font-weight:700;margin:0">'+streak()+' <span class="muted" style="font-size:16px">'+(streak()===1?'יום':'ימים')+'</span></p><p class="muted">'+(S.log[today()]?'למדת היום – כל הכבוד':'עוד לא למדת היום')+'</p></div>'
    + '<div class="card"><h3>סימולציה אחרונה</h3>'+(lastSim?'<p style="font-size:28px;font-weight:700;margin:0">'+lastSim.p+'%</p><p class="muted">הערכה גסה: '+band(lastSim.p)+'</p>':'<p class="muted">עוד לא נעשתה – היא מופיעה בתוכנית.</p>')+'</div>'
    + '</div>'
    + (S.goal&&S.goal.date ? '<p style="margin-top:18px"><button class="btn sm ghost" data-act="editgoal">שינוי יעד או תאריך מבחן</button></p>' : '');
  return h;
}

function vWords(){
  if (cards) return vCards();
  if (quiz) return vQuiz();
  if (match) return vMatch();
  const di = deckIdx(), dv = {n:0,l:0,k:0}; di.forEach(i=>dv[vstat(V[i].w)]++);
  const vc = dv, due = dueList().length, nl = Math.min(newLeft(), vc.n), tot = di.length;
  const list = wordList();
  return '<h1>אוצר מילים ומילות קישור</h1><p class="muted">כרטיסיות עם חזרה מרווחת: מילה שידעת חוזרת אחרי 1, 2, 3, 5 ימים, ומילה שלא ידעת חוזרת מיד. מילות הקישור באות ראשונות, כי הן המפתח להשלמת משפטים ולניסוח מחדש.</p>'
    + deckChooser()
    + '<div class="zone" style="margin:14px 0"><div class="meter"><span>התקדמות</span><div class="bar"><i style="width:'+(vc.k/tot*100)+'%"></i><i class="l" style="width:'+(vc.l/tot*100)+'%"></i></div><span class="v">'+vc.k+'/'+tot+'</span></div>'
    + '<p class="muted" style="margin:0 0 12px;font-size:14px">כחול כהה: נלמדה · כחול בהיר: בתהליך · היום: '+due+' לחזרה, '+nl+' חדשות (עד '+newDay()+' ביום)</p>'
    + '<div class="row"><button class="btn" data-act="cards" '+(due+nl?'':'disabled')+'>כרטיסיות ('+(due+nl)+')</button><button class="btn ghost" data-act="quiz">בוחן מילים – 10 שאלות</button><button class="btn ghost" data-act="match">משחק התאמה – מתיחת קו</button></div></div>'
    + '<input class="search" id="wsearch" placeholder="חיפוש מילה באנגלית או בעברית" value="'+esc(wsearch)+'">'
    + '<div class="wlist" id="wlist">'+listHTML(list)+'</div>';
}
function wordList(){ const q = wsearch.trim().toLowerCase(); return deckIdx().map(i=>V[i]).filter(x=>!q || x.w.toLowerCase().includes(q) || x.h.includes(q)); }
function listHTML(list){ const cap = 300; return list.slice(0,cap).map(x=>'<div><span class="dot '+vstat(x.w)+'"></span><span class="ew">'+esc(x.w)+'</span><span>'+esc(x.h)+'</span></div>').join('') + (list.length ? (list.length>cap ? '<p class="muted">מוצגות '+cap+' מתוך '+list.length+' – חפשו מילה כדי למצוא אותה</p>' : '') : '<p class="muted">לא נמצא</p>'); }
function deckChooser(){
  if (!token) return '';
  const opts = [['all','כל המילים',V.length],['core','מילות האמירנט',CORE]].concat(DECKMETA.map(d=>[d.id,d.title,d.n]));
  return '<div class="decks" role="group" aria-label="חבילת מילים">'+opts.map(o=>'<button class="chip'+(deck()===o[0]?' on':'')+'" data-act="deck" data-d="'+esc(o[0])+'">'+esc(o[1])+' <span>'+o[2]+'</span></button>').join('')
    + (decksState==='loading' ? '<span class="muted">טוען רשימות…</span>' : decksState==='error' ? '<button class="chip" data-act="retrylists">טעינת הרשימות נכשלה – נסו שוב</button>' : '')+'</div>';
}
function startCards(){
  const due = shuffle(dueList());
  const fresh = freshOrder().slice(0, Math.min(newLeft(), 25));
  const queue = due.slice(0, 40).concat(fresh);
  if (!queue.length){ toast('אין כרטיסיות להיום. מחר יהיו עוד!'); return; }
  cards = {queue, i:0, show:false, know:0, miss:0, rq:{}};
  go('words');
}
function vCards(){
  const c = cards;
  if (c.i >= c.queue.length) return '<h1>סיימת את הכרטיסיות</h1><p>'+c.know+' ״ידעתי״ · '+c.miss+' ״עוד לא״</p><div class="row"><button class="btn" data-act="endcards">חזרה</button><button class="btn ghost" data-act="quiz">בוחן מילים</button></div>';
  const x = V[c.queue[c.i]], isNew = !S.v[x.w];
  return '<div class="qhead"><span class="tag">כרטיסיות</span><span class="muted">'+(c.i+1)+' / '+c.queue.length+'</span><button class="btn sm ghost" data-act="endcards" style="margin-inline-start:auto">יציאה</button></div>'
    + '<div class="prog"><i style="width:'+(c.i/c.queue.length*100)+'%"></i></div>'
    + '<div class="flash"><div><div class="row" style="justify-content:center;margin-bottom:12px">'+(isNew?'<span class="pill">חדשה</span>':'')+(x.lv===2?'<span class="pill">רמה מתקדמת</span>':'')+(x.c?'<span class="pill">'+esc(x.c)+'</span>':'')+'</div><div class="w">'+esc(x.w)+'</div><button class="btn sm ghost" style="margin-top:10px" data-act="say" data-v="'+c.queue[c.i]+'">🔊 הגייה</button>'
    + (c.show ? '<div class="h">'+esc(x.h)+'</div>' : '<p class="muted" style="margin-top:14px">נסו להיזכר בפירוש, ואז חשפו</p>') + '</div></div>'
    + '<div class="row" style="margin-top:14px;justify-content:center">'+(c.show
      ? '<button class="btn ghost" data-act="cmiss" style="border-color:var(--red);color:var(--red)">עוד לא ידעתי</button><button class="btn" data-act="cknow">ידעתי</button>'
      : '<button class="btn" data-act="flip">הצג פירוש</button>')+'</div>';
}
function cardAnswer(know){
  const c = cards, idx = c.queue[c.i], x = V[idx], td = dayNum(today());
  let r = S.v[x.w];
  if (!r){ r = S.v[x.w] = {b:0, d:td}; S.nw[today()] = (S.nw[today()]||0)+1; }
  if (know){ r.b = Math.min(r.b+1, 5); r.d = td+INT[r.b]; c.know++; }
  else { r.b = 0; r.d = td; c.miss++; c.rq[idx] = (c.rq[idx]||0)+1; if (c.rq[idx]<=2) c.queue.push(idx); }
  c.i++; c.show = false; bump();
  if (c.i >= c.queue.length) completeTask('cards');
  save(); render();
}
function startQuiz(){
  const di = deckIdx();
  let pool = di.filter(i=>S.v[V[i].w]);
  if (pool.length < 10) pool = di.slice(0, 60);
  pool = shuffle(pool).sort((a,b)=>(S.v[V[a].w]||{b:0}).b-(S.v[V[b].w]||{b:0}).b).slice(0,10);
  quiz = {items: pool.map(i=>{ const others = shuffle(di.filter(j=>j!==i && V[j].h!==V[i].h)).slice(0,3); const o = shuffle([i].concat(others)); return {i, o, a:o.indexOf(i)}; }), k:0, ch:null, ok:0};
  cards = null; go('words');
}
function vQuiz(){
  const z = quiz;
  if (z.k >= z.items.length) return '<h1>בוחן מילים: '+z.ok+' / '+z.items.length+'</h1><p class="muted">מילים שטעית בהן חוזרות לכרטיסיות של היום.</p><div class="row"><button class="btn" data-act="quiz">בוחן נוסף</button><button class="btn ghost" data-act="endquiz">חזרה</button></div>';
  const it = z.items[z.k], x = V[it.i];
  return '<div class="qhead"><span class="tag">בוחן מילים</span><span class="muted">'+(z.k+1)+' / '+z.items.length+'</span><button class="btn sm ghost" data-act="endquiz" style="margin-inline-start:auto">יציאה</button></div>'
    + '<div class="prog"><i style="width:'+(z.k/z.items.length*100)+'%"></i></div>'
    + '<p class="instr">מה פירוש המילה?</p><p class="stem en" dir="ltr" style="font-size:28px;font-weight:600">'+esc(x.w)+'</p>'
    + '<div class="opts">'+it.o.map((j,k)=>{ let c=''; if(z.ch!=null) c = k===it.a?'ok':(k===z.ch?'no':''); return '<button class="opt '+c+'" style="text-align:right" data-act="qpick" data-k="'+k+'" '+(z.ch!=null?'disabled':'')+'><span class="bub">'+(k+1)+'</span><span>'+esc(V[j].h)+'</span></button>'; }).join('')+'</div>'
    + (z.ch!=null ? '<div class="row" style="margin-top:14px"><button class="btn" data-act="qnext">הבאה</button></div>' : '');
}

/* ---------- matching game: drag a line from each English word to its meaning ---------- */
function pickMatchWords(n){
  const td = dayNum(today()), seen = [], fresh = [];
  V.forEach((x,i)=>{ if (!inDeck(i)) return; const r=S.v[x.w]; if (r) seen.push([i, (r.d<=td?0:1) + r.b/10 + Math.random()/20]); else fresh.push(i); });
  seen.sort((a,b)=>a[1]-b[1]);
  const order = seen.slice(0, Math.ceil(n*0.7)).map(a=>a[0]).concat(freshOrder(), seen.slice(Math.ceil(n*0.7)).map(a=>a[0]));
  const out = [], used = new Set();
  for (const i of order){ const h = V[i].h.split(/[,;]/)[0].trim(); if (used.has(h)) continue; used.add(h); out.push(i); if (out.length>=n) break; }
  return shuffle(out);
}
function startMatch(){
  const w = pickMatchWords(18);
  match = {rounds:[w.slice(0,6), w.slice(6,12), w.slice(12,18)], r:0, done:{}, err:{}, errors:0, start:Date.now(), sel:null, over:false};
  cards = null; quiz = null; go('words');
}
const mSecs = () => Math.round(((match.end||Date.now()) - match.start)/1000);
const fmt = t => Math.floor(t/60)+':'+pad(t%60);
function vMatch(){
  const m = match;
  if (m.over){
    const t = mSecs(), n = m.rounds.flat().length, clean = n - Object.keys(m.err).length;
    return '<h1>כל הכבוד! '+clean+' / '+n+' בלי טעות</h1>'
      + '<div class="grid" style="margin:12px 0"><div class="card"><h3>זמן</h3><p style="font-size:28px;font-weight:700;margin:0">'+fmt(t)+'</p><p class="muted">'+(S.mg.best===t?'שיא חדש!':'השיא שלך: '+fmt(S.mg.best))+'</p></div><div class="card"><h3>טעויות</h3><p style="font-size:28px;font-weight:700;margin:0">'+m.errors+'</p><p class="muted">מילים שטעית בהן חוזרות לכרטיסיות של היום</p></div></div>'
      + (Object.keys(m.err).length ? '<h2>מילים לחזרה</h2><div class="wlist">'+Object.keys(m.err).map(i=>'<div><span class="dot l"></span><span class="ew">'+esc(V[i].w)+'</span><span>'+esc(V[i].h)+'</span></div>').join('')+'</div>' : '')
      + '<div class="row" style="margin-top:16px"><button class="btn" data-act="match">משחק נוסף</button><button class="btn ghost" data-act="endmatch">חזרה</button></div>';
  }
  const ids = m.rounds[m.r], he = shuffle(ids.slice());
  return '<div class="qhead"><span class="tag">משחק התאמה</span><span class="muted">סבב '+(m.r+1)+' מתוך '+m.rounds.length+'</span><span class="timer" id="mtime">'+fmt(mSecs())+'</span><button class="btn sm ghost" data-act="endmatch">יציאה</button></div>'
    + '<div class="prog"><i style="width:'+(m.r/m.rounds.length*100)+'%"></i></div>'
    + '<p class="instr">גררו קו מכל מילה באנגלית אל הפירוש שלה. אפשר גם להקיש על מילה ואז על הפירוש.</p>'
    + '<div class="mboard" id="mboard" dir="ltr"><svg id="mlines" aria-hidden="true"></svg>'
    + '<div class="mcol">'+ids.map(i=>'<button class="mi en'+(m.done[i]?' ok':'')+'" data-side="en" data-i="'+i+'">'+esc(V[i].w)+'<i class="pin"></i></button>').join('')+'</div>'
    + '<div class="mcol he" dir="rtl">'+he.map(i=>'<button class="mi'+(m.done[i]?' ok':'')+'" data-side="he" data-i="'+i+'"><i class="pin"></i>'+esc(V[i].h)+'</button>').join('')+'</div></div>'
    + '<p class="muted" id="mstat" style="margin-top:12px">טעויות: '+m.errors+'</p>';
}
function anchor(el, board){
  const r = el.getBoundingClientRect(), b = board.getBoundingClientRect();
  return {x: (el.dataset.side==='en' ? r.right : r.left) - b.left, y: r.top + r.height/2 - b.top};
}
function lineSVG(a, b, cls){ const dx = Math.max(30, Math.abs(b.x-a.x)/2); return '<path class="'+cls+'" d="M'+a.x+','+a.y+' C'+(a.x+dx)+','+a.y+' '+(b.x-dx)+','+b.y+' '+b.x+','+b.y+'"/>'; }
function drawLines(temp){
  const board = $('#mboard'), svg = $('#mlines'); if (!board || !svg) return;
  const W = board.clientWidth, H = board.clientHeight;
  svg.setAttribute('viewBox','0 0 '+W+' '+H);
  let h = '';
  match.rounds[match.r].forEach(i=>{ if (!match.done[i]) return; const a=board.querySelector('.mi[data-side=en][data-i="'+i+'"]'), b=board.querySelector('.mi[data-side=he][data-i="'+i+'"]'); if (a&&b) h += lineSVG(anchor(a,board), anchor(b,board), 'good'); });
  if (temp) h += temp;
  svg.innerHTML = h;
}
function setSel(el){ document.querySelectorAll('.mi.sel').forEach(x=>x.classList.remove('sel')); match.sel = el; if (el) el.classList.add('sel'); }
function tryPair(a, b){
  const board = $('#mboard'), en = a.dataset.side==='en' ? a : b, he = en===a ? b : a;
  const i = +en.dataset.i, td = dayNum(today()), w = V[i].w;
  if (en.dataset.i === he.dataset.i){
    match.done[i] = 1; en.classList.add('ok'); he.classList.add('ok'); bump();
    let r = S.v[w];
    if (match.err[i]) { /* already reset when the mistake happened */ }
    else if (!r){ S.v[w] = {b:1, d:td+INT[1]}; S.nw[today()] = (S.nw[today()]||0)+1; }
    else if (r.d <= td){ r.b = Math.min(r.b+1,5); r.d = td+INT[r.b]; }
    save(); drawLines();
    if (match.rounds[match.r].every(k=>match.done[k])){
      setTimeout(()=>{ if (!match) return; if (match.r+1 < match.rounds.length){ match.r++; render(); } else finishMatch(); }, 650);
    }
  } else {
    match.errors++; match.err[i] = 1; S.v[w] = {b:0, d:td}; save();
    en.classList.add('bad'); he.classList.add('bad');
    drawLines(lineSVG(anchor(en,board), anchor(he,board), 'bad'));
    setTimeout(()=>{ en.classList.remove('bad'); he.classList.remove('bad'); drawLines(); }, 700);
    const st = $('#mstat'); if (st) st.textContent = 'טעויות: '+match.errors;
  }
}
function finishMatch(){
  clearInterval(mTimer); match.end = Date.now(); match.over = true;
  const t = mSecs(); S.mg = S.mg || {best:0,games:0}; S.mg.games++; if (!S.mg.best || t < S.mg.best) S.mg.best = t;
  completeTask('match'); save(); render();
}
function initBoard(){
  const board = $('#mboard'); if (!board) return;
  if (mRO) mRO.disconnect();
  mRO = new ResizeObserver(()=>drawLines()); mRO.observe(board);
  drawLines();
  clearInterval(mTimer); mTimer = setInterval(()=>{ const el=$('#mtime'); if (!el || !match || match.over) return clearInterval(mTimer); el.textContent = fmt(mSecs()); }, 1000);
  board.addEventListener('pointerdown', e => {
    const it = e.target.closest('.mi'); if (!it || it.classList.contains('ok')) return;
    e.preventDefault(); drag = {from:it, x:e.clientX, y:e.clientY, moved:false};
    try { board.setPointerCapture(e.pointerId); } catch(x) {}
  });
  board.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX-drag.x, e.clientY-drag.y) > 8){ drag.moved = true; setSel(null); }
    if (drag.moved){ const b = board.getBoundingClientRect(), a = anchor(drag.from, board), p = {x:e.clientX-b.left, y:e.clientY-b.top}; drawLines(drag.from.dataset.side==='en' ? lineSVG(a,p,'temp') : lineSVG(p,a,'temp')); }
  });
  board.addEventListener('pointerup', e => {
    if (!drag) return; const from = drag.from, moved = drag.moved; drag = null;
    if (moved){
      drawLines();
      const el = document.elementFromPoint(e.clientX, e.clientY), to = el && el.closest('.mi');
      if (to && to.dataset.side !== from.dataset.side && !to.classList.contains('ok')) tryPair(from, to);
    } else if (match.sel && match.sel !== from && match.sel.dataset.side !== from.dataset.side){ const s0 = match.sel; setSel(null); tryPair(s0, from); }
    else setSel(match.sel === from ? null : from);
  });
  board.addEventListener('pointercancel', () => { drag = null; drawLines(); });
}
/* ---------- word popup ---------- */
function showPop(el){
  const i = +el.dataset.v, x = V[i], p = $('#pop'); if (!p) return;
  p.innerHTML = '<div class="row" style="gap:8px"><b class="en" dir="ltr">'+esc(x.w)+'</b><button class="btn sm ghost" data-act="say" data-v="'+i+'">🔊</button></div><div>'+esc(x.h)+'</div><button class="btn sm" style="margin-top:8px" data-act="addword" data-v="'+i+'">הוסף לכרטיסיות של היום</button>';
  p.hidden = false;
  const r = el.getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight;
  let left = Math.min(Math.max(8, r.left + r.width/2 - pw/2), innerWidth - pw - 8);
  let top = r.bottom + 8; if (top + ph > innerHeight - 8) top = r.top - ph - 8;
  p.style.left = left+'px'; p.style.top = top+'px';
}
function hidePop(){ const p = $('#pop'); if (p) p.hidden = true; }
window.addEventListener('scroll', hidePop, {passive:true});

function lvStat(t){ const ids = idsOf(t).filter(id=>BANK[id].lv===2); return {total:ids.length, seen:ids.filter(id=>S.q[id]).length}; }
function vPractice(){
  if (sess) return vSession();
  const card = (t, extra) => { const s = tstat(t);
    return '<div class="card"><h3>'+TYPES[t]+'</h3><p class="muted" style="font-size:14px">'+extra+'</p>'
      + '<div class="meter"><span>נפתרו</span><div class="bar"><i style="width:'+(s.seen/s.total*100)+'%"></i></div><span class="v">'+s.seen+'/'+s.total+'</span></div>'
      + (lvStat(t).total ? '<div class="meter"><span>מתוכן ברמה מתקדמת</span><div class="bar"><i style="width:'+(lvStat(t).seen/lvStat(t).total*100)+'%"></i></div><span class="v">'+lvStat(t).seen+'/'+lvStat(t).total+'</span></div>' : '')
      + '<p class="muted" style="font-size:14px">'+(s.pct==null?'עוד לא תרגלת':'הצלחה: '+s.pct+'%')+'</p><button class="btn" data-act="go" data-go="p:'+t+'">התחל סבב</button></div>'; };
  const w = wrongIds().length;
  return '<h1>תרגול לפי סוג שאלה</h1><p class="muted">בכל סבב מקבלים קודם שאלות שלא ראית, אחר כך שאלות שטעית בהן. אחרי כל תשובה מופיע הסבר.</p>'
    + '<label class="toggle"><input type="checkbox" id="timed" '+(S.timed?'checked':'')+'> <span><b>מצב קצב מבחן</b> – שעון לכל שאלה: דקה להשלמת משפט, 2 דקות לניסוח מחדש, 3 לשאלת קריאה. כשהזמן נגמר השאלה נחשבת טעות.</span></label>'
    + (ADV() ? '<p class="muted" style="font-size:14px">היעד שלך '+S.goal.target+', אז הסבבים מתחילים מהשאלות ברמה המתקדמת.</p>' : '')
    + '<div class="row" style="margin:14px 0"><button class="btn" data-act="go" data-go="p:weak">חיזוק הנושא החלש ('+TYPES[weakest()]+')</button><button class="btn ghost" data-act="go" data-go="p:wrong" '+(w?'':'disabled')+'>מחברת טעויות ('+w+')</button></div>'
    + '<h2>פרקים 1–6 של הבחינה</h2><div class="grid">'+card('sc','4 שאלות בפרק, 4 דקות – דקה לשאלה')+card('rs','3 שאלות בפרק, 6 דקות – שתי דקות לשאלה')+card('rc','קטע ו-5 שאלות, 15 דקות')+'</div>'
    + '<h2>פרקים 7–8: סוגי השאלות החדשים</h2><div class="grid">'+card('ls','שאלות על הרצאה או שיחה, והשלמת קטע שמע')+card('wf','הקלדת המילה החסרה בצורה הנכונה')+card('gr','בחירת הצורה הדקדוקית הנכונה')+'</div>';
}
function vSession(){
  const s = sess;
  if (s.done){
    const n = s.items.length;
    return '<h1>סיום סבב: '+s.ok+' / '+n+'</h1><p class="muted">'+(s.ok===n?'מושלם!':s.ok/n>=0.75?'עבודה טובה. השאלות שטעית בהן נשמרו במחברת הטעויות.':'השאלות שטעית בהן נשמרו במחברת הטעויות – כדאי לעבור עליהן שוב.')+'</p>'
      + '<div class="row"><button class="btn" data-act="go" data-go="p:'+s.key+'">סבב נוסף</button><button class="btn ghost" data-act="endsess" data-to="today">חזרה להיום</button></div>';
  }
  const q = s.items[s.i], ch = s.ans[s.i];
  return '<div class="qhead"><span class="tag">'+(s.key==='wrong'?'מחברת טעויות · ':'')+TYPES[q.t]+'</span>'+(q.lv===2?'<span class="tag adv">מתקדם</span>':'')+'<span class="muted">שאלה '+(s.i+1)+' מתוך '+s.items.length+'</span>'+(S.timed&&ch==null?'<span class="timer" id="qtime"></span>':'')+'<button class="btn sm ghost" data-act="endsess" style="margin-inline-start:auto">יציאה</button></div>'
    + '<div class="prog"><i style="width:'+(s.i/s.items.length*100)+'%"></i></div>'
    + questionHTML(q, ch, 'practice')
    + (ch!=null ? '<div class="row" style="margin-top:14px"><button class="btn" data-act="next">'+(s.i+1<s.items.length?'לשאלה הבאה':'סיום')+'</button></div>' : '');
}

/* ---------- simulation ---------- */
const SIMPLAN = [['sc',4,4],['sc',4,4],['rc',5,15],['rs',3,6],['rs',3,6],['sc',4,4],['ls',4,4],['wf',5,3]];
const SIMHALF = [['sc',4,4],['rs',3,6],['rc',5,15],['sc',4,4]];
function startSim(half){
  const used = new Set();
  const chapters = (half ? SIMHALF : SIMPLAN).map(([t,n,m])=>{
    let items;
    if (t==='rc'){ const p = pickPassage(); items = p.qs.map((_,i)=>p.id+'_'+i); }
    else if (t==='ls'){ items = idsOf('ls').filter(id=>BANK[id].k==='talk'); items = shuffle(items).sort((a,b)=>((S.q[a]||{}).n||0)-((S.q[b]||{}).n||0)).slice(0,n); }
    else items = pickIds(t, n, used);
    items.forEach(id=>used.add(id));
    return {t, m, items: items.map(prep)};
  });
  sim = {phase:'intro', ch:0, i:0, ans:{}, plays:{}, left:0, chapters, done:false, half:!!half};
  go('sim');
}
function simStartChapter(){
  sim.phase = 'run'; sim.i = 0; sim.left = sim.chapters[sim.ch].m*60;
  clearInterval(simTimer);
  simTimer = setInterval(()=>{ if(!sim || sim.phase!=='run') return clearInterval(simTimer); sim.left--; paintTimer(); if (sim.left<=0) simNextChapter(true); }, 1000);
  render();
}
function paintTimer(){ const el = $('#timer'); if(!el) return; const l = Math.max(sim.left,0); el.textContent = Math.floor(l/60)+':'+pad(l%60); el.classList.toggle('low', l<=30); }
function simNextChapter(timeout){
  clearInterval(simTimer);
  if (tts) try{ tts.stop(); }catch(e){}
  if (timeout) toast('הזמן של הפרק נגמר');
  if (sim.ch+1 < sim.chapters.length){ sim.ch++; sim.phase = 'between'; render(); }
  else simFinish();
}
function simFinish(){
  clearInterval(simTimer);
  let c=0, n=0;
  sim.chapters.forEach((chp,ci)=>{ chp.ok=0; chp.items.forEach((q,i)=>{ const ok = isRight(q, sim.ans[ci+'_'+i]); record(q.id, ok); n++; if(ok){c++; chp.ok++;} }); });
  const p = Math.round(c/n*100);
  S.sims.push({d:today(), p, c, n, half:sim.half||undefined});
  sim.done = true; sim.phase = 'result'; sim.res = {c,n,p};
  completeTask(sim.half?'sim2':'sim'); save(); render();
}
function vSim(){
  if (!sim) {
    const last = S.sims.slice(-3).reverse();
    return '<h1>סימולציה מלאה</h1><p>8 פרקים בתנאי זמן, לפי המבנה הרשמי של האמירנט: השלמת משפטים, קטע קריאה, ניסוח מחדש, ושני פרקים מסוגי השאלות החדשים (כאן: האזנה ויצירת מילה). כ-46 דקות.</p>'
      + '<div class="zone"><ul class="tips"><li>לכל פרק שעון משלו. כשהזמן נגמר עוברים לפרק הבא.</li><li>בתוך פרק אפשר לעבור בין השאלות ולשנות תשובות. אי אפשר לחזור לפרק קודם.</li><li>אין משוב עד הסוף – בדיוק כמו בבחינה.</li><li>בפרק השמע כל קטע מושמע פעם אחת.</li><li>כדאי לשבת במקום שקט, עם אוזניות.</li></ul></div>'
      + '<div class="row" style="margin:16px 0"><button class="btn" data-act="simstart">סימולציה מלאה (כ-46 דק׳)</button><button class="btn ghost" data-act="simhalf">חצי סימולציה (29 דק׳)</button></div>'
      + '<p class="muted" style="font-size:14px">חצי סימולציה: השלמת משפטים, ניסוח מחדש, קטע קריאה והשלמת משפטים – מתאימה ליום של חצי שעה.</p>'
      + (last.length ? '<h2>סימולציות קודמות</h2><table><thead><tr><th>תאריך</th><th>תשובות נכונות</th><th>הערכה גסה</th></tr></thead><tbody>'+last.map(s=>'<tr><td>'+short(s.d)+(s.half?' · חצי':'')+'</td><td class="n">'+s.c+'/'+s.n+' ('+s.p+'%)</td><td>'+band(s.p)+'</td></tr>').join('')+'</tbody></table>' : '');
  }
  const chp = sim.chapters[sim.ch];
  if (sim.phase==='intro' || sim.phase==='between'){
    return '<div class="qhead"><span class="tag">סימולציה</span><span class="muted">פרק '+(sim.ch+1)+' מתוך '+sim.chapters.length+'</span><button class="btn sm ghost" data-act="simquit" style="margin-inline-start:auto">ביטול</button></div>'
      + '<h1>פרק '+(sim.ch+1)+': '+TYPES[chp.t]+'</h1><p>'+chp.items.length+' שאלות · '+chp.m+' דקות</p><p class="muted">'+INSTR[chp.t==='ls'?'talk':chp.t]+'</p>'
      + '<div class="row" style="margin-top:16px"><button class="btn" data-act="simch">התחלת הפרק</button></div>';
  }
  if (sim.phase==='result'){
    const r = sim.res;
    let h = '<h1>תוצאה: '+r.c+' / '+r.n+' ('+r.p+'%)</h1>'
      + '<div class="zone" style="margin:12px 0"><p style="margin:0"><b>הערכה גסה: '+band(r.p)+'</b></p><p class="muted" style="margin:4px 0 0;font-size:14px">זו לא נוסחת הציון הרשמית – הבחינה האמיתית אדפטיבית ומשקללת את רמת הקושי. ההערכה טובה למעקב אחרי מגמה בין סימולציות.</p></div>'
      + '<table><thead><tr><th>פרק</th><th>סוג</th><th>נכונות</th></tr></thead><tbody>'+sim.chapters.map((c,i)=>'<tr><td class="n">'+(i+1)+'</td><td>'+TYPES[c.t]+'</td><td class="n">'+c.ok+'/'+c.items.length+'</td></tr>').join('')+'</tbody></table>'
      + '<h2>תשובות שגויות – עם הסברים</h2>';
    const wrong = [];
    sim.chapters.forEach((c,ci)=>c.items.forEach((q,i)=>{ if(!isRight(q, sim.ans[ci+'_'+i])) wrong.push({q, ch:sim.ans[ci+'_'+i]}); }));
    h += wrong.length ? wrong.map(w=>'<details class="card" style="margin-bottom:10px"><summary>'+TYPES[w.q.t]+': <span class="en" dir="ltr">'+esc(w.q.p.slice(0,70))+(w.q.p.length>70?'…':'')+'</span></summary>'+questionHTML(w.q, w.ch, 'review')+'</details>').join('') : '<p>אין טעויות. מצוין!</p>';
    return h + '<div class="row" style="margin-top:16px"><button class="btn" data-act="simquit">סיום</button><button class="btn ghost" data-act="go" data-go="p:wrong">למחברת הטעויות</button></div>';
  }
  const q = chp.items[sim.i], key = sim.ch+'_'+sim.i, n = chp.items.length;
  return '<div class="qhead"><span class="tag">פרק '+(sim.ch+1)+'/'+sim.chapters.length+' · '+TYPES[chp.t]+'</span><span class="muted">שאלה '+(sim.i+1)+' מתוך '+n+'</span><span class="timer" id="timer"></span></div>'
    + '<div class="qnav">'+chp.items.map((_,i)=>'<button data-act="simgo" data-k="'+i+'" class="'+(sim.ans[sim.ch+'_'+i]!=null&&sim.ans[sim.ch+'_'+i]!==''?'a':'')+(i===sim.i?' cur':'')+'" aria-label="שאלה '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div>'
    + questionHTML(q, sim.ans[key], 'sim')
    + '<div class="row" style="margin-top:16px">'+(sim.i>0?'<button class="btn ghost" data-act="simgo" data-k="'+(sim.i-1)+'">הקודמת</button>':'')
    + (sim.i+1<n?'<button class="btn" data-act="simgo" data-k="'+(sim.i+1)+'">הבאה</button>':'<button class="btn" data-act="simend">'+(sim.ch+1<sim.chapters.length?'סיום הפרק':'סיום הסימולציה')+'</button>')+'</div>';
}

function vProgress(){
  const vc = vcounts();
  const types = ['sc','rs','rc','ls','wf','gr'];
  const days = []; for (let k=9; k>=0; k--){ const d=new Date(); d.setDate(d.getDate()-k); days.push(d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())); }
  const mx = Math.max(1, ...days.map(d=>S.log[d]||0));
  return '<h1>ההתקדמות שלך</h1>'
    + '<h2>הצלחה לפי סוג שאלה</h2>'+types.map(t=>{ const s=tstat(t); return '<div class="meter"><span>'+TYPES[t]+'</span><div class="bar"><i style="width:'+(s.pct||0)+'%"></i></div><span class="v">'+(s.pct==null?'—':s.pct+'%')+'</span></div>'; }).join('')
    + '<p class="muted" style="font-size:14px">נושא לחיזוק עכשיו: '+TYPES[weakest()]+' · במחברת הטעויות: '+wrongIds().length+' שאלות</p>'
    + '<h2>אוצר מילים</h2><div class="meter"><span>נלמדו</span><div class="bar"><i style="width:'+(vc.k/V.length*100)+'%"></i><i class="l" style="width:'+(vc.l/V.length*100)+'%"></i></div><span class="v">'+vc.k+'/'+V.length+'</span></div>'
    + '<h2>שאלות שפתרת ב-10 הימים האחרונים</h2><div class="acts">'+days.map(d=>'<div><span>'+(S.log[d]||'')+'</span><i style="height:'+((S.log[d]||0)/mx*60)+'px"></i>'+short(d)+'</div>').join('')+'</div>'
    + '<h2>סימולציות</h2>'+(S.sims.length?'<table><thead><tr><th>תאריך</th><th>נכונות</th><th>הערכה גסה</th></tr></thead><tbody>'+S.sims.map(s=>'<tr><td>'+short(s.d)+(s.half?' · חצי':'')+'</td><td class="n">'+s.c+'/'+s.n+' ('+s.p+'%)</td><td>'+band(s.p)+'</td></tr>').join('')+'</tbody></table>':'<p class="muted">עוד אין סימולציות.</p>')
    + '<h2>איפוס</h2>'+(confirmReset?'<div class="zone"><p>למחוק את כל ההתקדמות? אי אפשר לבטל את זה.</p><div class="row"><button class="btn" style="background:var(--red);border-color:var(--red)" data-act="doreset">כן, למחוק הכול</button><button class="btn ghost" data-act="noreset">ביטול</button></div></div>':'<button class="btn ghost" data-act="askreset">איפוס ההתקדמות</button>');
}

function vTips(){
  const rows = [['1','השלמת משפטים','4','4 דק׳'],['2','השלמת משפטים','4','4 דק׳'],['3','קטע קריאה','5','15 דק׳'],['4','ניסוח מחדש','3','6 דק׳'],['5','ניסוח מחדש','3','6 דק׳'],['6','השלמת משפטים','4','4 דק׳'],['7–8','שניים מתוך: השלמת קטע שמע, שאלות על הרצאה/שיחה, יצירת מילה, דקדוק בהקשר','משתנה','3–7 דק׳']];
  return '<h1>מבנה הבחינה ואסטרטגיות</h1><p>האמירנט היא בחינה ממוחשבת ואדפטיבית: רמת הקושי מותאמת לתשובות שלך. היא נמשכת עד 50 דקות, והציון בסולם 50–150. '
    + 'רמות: 85–99 טרום בסיסי ב׳, 100–119 בסיסי, 120–133 מתקדמים א׳, 134 ומעלה פטור.</p>'
    + '<h2>איך עולים מ-99 ל-115</h2><ul class="tips"><li><b>אוצר מילים ברמה גבוהה.</b> בבחינה אדפטיבית, ככל שעונים נכון השאלות נעשות קשות יותר, ובשאלות הקשות המילים הן הפער העיקרי. לכן התוכנית מוסיפה כל יום מילים מהרמה המתקדמת.</li><li><b>אל תיבהלו משאלה קשה.</b> שאלה קשה היא בדרך כלל סימן שעניתם נכון על הקודמות.</li><li><b>קצב.</b> הפעילו בתרגול את ״מצב קצב מבחן״, כדי להתרגל לדקה לשאלת השלמה.</li><li><b>מבנים מתקדמים בניסוח מחדש:</b> Not until / Only after / Hardly / Little did (היפוך), let alone, albeit, Were it not for, Had it not been for.</li><li><b>דקדוק ויצירת מילה</b> הם נקודות מהירות – כדאי לסגור אותם עם טבלת הסיומות למטה.</li></ul>'
    + '<div class="scroll"><table class="stack"><thead><tr><th>פרק</th><th>סוג שאלה</th><th>שאלות</th><th>זמן</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td'+(i>1?' class="n"':'')+'>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
    + '<p class="muted" style="font-size:14px">לפי המצגת הרשמית של מרכז ארצי לבחינות והערכה. לפעמים מוצגת מטלת כתיבה של 12 דקות במקום פרקים 7–8. <a href="https://nite.org.il/wp-content/uploads/2024/12/amirnet-presentation.pdf">למצגת הרשמית</a></p>'
    + '<div class="zone" style="margin:16px 0"><b>הכלל הכי חשוב:</b> שאלה שלא ענית עליה נחשבת טעות. לכן אסור להשאיר שאלה ריקה – אם אין זמן, מנחשים.</div>'
    + '<h2>השלמת משפטים · דקה לשאלה</h2><ul class="tips"><li>קוראים את כל המשפט לפני האפשרויות, ומחפשים מילת מפתח: although, but, despite ← ניגוד; because, so, therefore ← סיבה ותוצאה.</li><li>מנחשים מילה משלך לחסר (גם בעברית), ואז מחפשים את האפשרות הקרובה אליה.</li><li>בודקים גם דקדוק: despite + שם עצם, although + משפט; in order to + פועל, so that + נושא ופועל.</li><li>פוסלים אפשרויות. גם אם לא מכירים את המילה הנכונה, אפשר להגיע אליה בפסילת השאר.</li></ul>'
    + '<h2>ניסוח מחדש · שתי דקות לשאלה</h2><ul class="tips"><li>מבינים קודם את המשפט המקורי: מי עשה מה, מתי, ולמה.</li><li>זהירות מאפשרות שחוזרות על אותן מילים – הן הרבה פעמים מלכודת. מה שקובע הוא המשמעות.</li><li>בודקים ארבעה דברים: שלילה (hardly, rarely, unless), זמן, כמות (few, doubled) וכיוון של סיבה ותוצאה.</li><li>פוסלים אפשרות שמוסיפה מידע או מגזימה (always, never, certainly).</li></ul>'
    + '<h2>הבנת הנקרא · 15 דקות לקטע</h2><ul class="tips"><li>קריאה ראשונה מהירה: מה הנושא ומה הרעיון של כל פסקה.</li><li>השאלות בדרך כלל לפי סדר הקטע. מחפשים בקטע את המקום שהשאלה מתייחסת אליו.</li><li>התשובה צריכה להתבסס על הטקסט, לא על ידע כללי.</li><li>בשאלות NOT או EXCEPT בודקים כל אפשרות מול הקטע.</li></ul>'
    + '<h2>שמע ויצירת מילה</h2><ul class="tips"><li>קוראים את השאלה לפני ההשמעה, אם אפשר, כדי לדעת למה להקשיב.</li><li>בהשלמת קטע שמע, מילים כמו However, For this reason, In other words מסמנות את כיוון ההמשך.</li><li>ביצירת מילה שואלים: איזה חלק דיבר צריך כאן? אחרי the/a בא שם עצם, לפני שם עצם בא תואר, ותיאור של פועל מסתיים ב-ly. וגם: האם המשמעות שלילית (un-, in-, im-, dis-)?</li></ul>'
    + '<h2>טבלת סיומות – ליצירת מילה</h2><div class="scroll"><table><thead><tr><th>חלק דיבר</th><th>סיומות נפוצות</th><th>דוגמאות</th></tr></thead><tbody>'
    + [['שם עצם','-tion, -ment, -ness, -ity, -ance/-ence, -hood, -al','decision, development, happiness, ability, arrival'],['תואר','-ful, -ous, -able, -ive, -al, -less','successful, famous, comfortable, active'],['תואר הפועל','-ly','carefully, quickly'],['פועל','-ize, -en, -ify','realize, strengthen, simplify'],['שלילה (תחילית)','un-, in-, im-, dis-, ir-','unemployment, invisible, impatient, disagree']].map(r=>'<tr><td>'+r[0]+'</td><td dir="ltr" style="text-align:left">'+r[1]+'</td><td dir="ltr" style="text-align:left">'+r[2]+'</td></tr>').join('')+'</tbody></table></div>'
    + '<h2>יום לפני ויום הבחינה</h2><ul class="tips"><li>לא ללמוד חומר חדש ביום האחרון. רק חזרה קלה על מילות קישור.</li><li>לישון לילה מלא, כי שינה עוזרת למוח לקבע את מה שלמדת.</li><li>להגיע מוקדם, עם תעודה מזהה.</li><li>לא להיתקע: לנחש, לסמן ולהמשיך.</li></ul>';
}

/* ---------- router ---------- */
function vLogin(){
  return '<div style="max-width:420px;margin:10px auto"><h1>כניסה לאמירנט 100</h1><p class="muted">עם חשבון ההתקדמות נשמרת בענן, ואפשר להמשיך מכל מכשיר – מחשב או טלפון.</p>'
    + '<form id="loginf" class="card" style="display:grid;gap:12px">'
    + '<label>שם משתמש<input class="search" id="lu" autocomplete="username" dir="ltr" required minlength="3" maxlength="30"></label>'
    + '<label>סיסמה<input class="search" id="lp" type="password" autocomplete="current-password" dir="ltr" required minlength="6"></label>'
    + '<p id="lerr" style="color:var(--red);margin:0;min-height:1.5em" role="alert"></p>'
    + '<div class="row"><button class="btn" type="submit" data-mode="login">כניסה</button><button class="btn ghost" type="submit" data-mode="register">הרשמה – משתמש חדש</button></div></form>'
    + '<p style="margin-top:14px"><button class="btn sm ghost" data-act="skip">להמשיך בלי חשבון (שמירה רק במכשיר הזה)</button></p></div>';
}
const VIEWS = {login:vLogin, today:vToday, words:vWords, practice:vPractice, sim:vSim, progress:vProgress, tips:vTips};
let route = 'today';
function go(r){ if (location.hash !== '#'+r) location.hash = r; else render(); }
function render(){
  const h = location.hash.slice(1);
  route = VIEWS[h] ? h : 'today';
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on', a.dataset.r===route));
  $('#main').innerHTML = VIEWS[route]();
  if (route==='sim' && sim && sim.phase==='run') paintTimer();
  qClock();
  const wi = $('#wfin'); if (wi && !wi.disabled) wi.focus({preventScroll:true});
  hidePop();
  if (route==='words' && match && !match.over) initBoard();
}
window.addEventListener('hashchange', ()=>{ render(); window.scrollTo(0,0); });

let toastT = 0;
function toast(t){ const el=$('#toast'); el.textContent=t; el.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>el.classList.remove('on'), 2600); }

/* ---------- actions ---------- */
function launch(g){
  if (g==='tips') return go('tips');
  if (g==='cards'){ quiz=null; return startCards(); }
  if (g==='quiz') return startQuiz();
  if (g==='match') return startMatch();
  if (g==='sim') return sim && !sim.done ? go('sim') : (sim=null, startSim(false));
  if (g==='sim2') return sim && !sim.done ? go('sim') : (sim=null, startSim(true));
  if (g.startsWith('p:')) return startPractice(g.slice(2));
}
/* timed practice: real exam pace per question */
const QT = {sc:60, gr:45, wf:45, rs:120, rc:180, ls:90};
let qTimer = 0;
function qClock(){
  clearInterval(qTimer);
  if (route!=='practice' || !sess || sess.done || !S.timed || sess.ans[sess.i]!=null) return;
  const key = sess.i; if (!sess.dl) sess.dl = {};
  if (!sess.dl[key]) sess.dl[key] = Date.now() + QT[sess.items[key].t]*1000;
  const tick = () => {
    const el = $('#qtime'); if (!sess || sess.i!==key || sess.ans[key]!=null) return clearInterval(qTimer);
    const l = Math.max(0, Math.round((sess.dl[key]-Date.now())/1000));
    if (el){ el.textContent = '⏱ '+Math.floor(l/60)+':'+pad(l%60); el.classList.toggle('low', l<=10); }
    if (l<=0){ clearInterval(qTimer); const q=sess.items[key]; sess.ans[key] = -1; record(q.id, false); save(); toast('הזמן לשאלה נגמר'); render(); }
  };
  tick(); qTimer = setInterval(tick, 500);
}
function wfCheck(){
  if (!sess) return; const q = sess.items[sess.i]; const v = ($('#wfin').value||'').trim();
  if (!v){ toast('הקלידו מילה'); return; }
  sess.ans[sess.i] = v; const ok = isRight(q, v); record(q.id, ok); if (ok) sess.ok++; save(); render();
}
const ACT = {
  go: b => launch(b.dataset.go),
  toggle: b => { const k=b.dataset.k; if (S.plan[k]) delete S.plan[k]; else S.plan[k]=1; save(); render(); },
  pick: b => {
    const k = +b.dataset.k;
    if (route==='sim' && sim && sim.phase==='run'){ sim.ans[sim.ch+'_'+sim.i] = k; render(); return; }
    if (!sess || sess.ans[sess.i]!=null) return;
    const q = sess.items[sess.i]; sess.ans[sess.i] = k; const ok = k===q.a; record(q.id, ok); if (ok) sess.ok++; save(); render();
  },
  wfcheck: wfCheck,
  next: () => { if (sess.i+1 < sess.items.length){ sess.i++; } else { sess.done = true; completeTask('p:'+sess.key); save(); } render(); window.scrollTo(0,0); },
  endsess: b => { sess = null; b.dataset.to ? go(b.dataset.to) : render(); },
  play: b => { const q = BANK[b.dataset.id]; if (route==='sim' && sim){ if (sim.plays[q.id]) return; sim.plays[q.id]=1; b.disabled=true; b.dataset.used='1'; } play(q); },
  cards: () => { quiz=null; startCards(); },
  flip: () => { cards.show = true; render(); },
  cknow: () => cardAnswer(true),
  cmiss: () => cardAnswer(false),
  endcards: () => { cards = null; render(); },
  quiz: () => startQuiz(),
  qpick: b => { const z=quiz; if (z.ch!=null) return; z.ch=+b.dataset.k; const it=z.items[z.k], w=V[it.i].w, td=dayNum(today()); let r=S.v[w]; if(!r){ r=S.v[w]={b:0,d:td}; }
    if (z.ch===it.a){ z.ok++; r.b=Math.min(r.b+1,5); r.d=td+INT[r.b]; } else { r.b=0; r.d=td; } save(); render(); },
  qnext: () => { quiz.k++; quiz.ch=null; if (quiz.k>=quiz.items.length){ completeTask('quiz'); save(); } render(); },
  endquiz: () => { quiz = null; render(); },
  simstart: () => startSim(false),
  simhalf: () => startSim(true),
  editgoal: () => { editingGoal = true; go('today'); render(); },
  cancelgoal: () => { editingGoal = false; render(); },
  simch: () => simStartChapter(),
  simgo: b => { sim.i = +b.dataset.k; render(); },
  simend: () => simNextChapter(false),
  simquit: () => { clearInterval(simTimer); sim = null; render(); },
  showlogin: () => go('login'),
  match: () => startMatch(),
  deck: b => { S.deck = b.dataset.d; save(); render(); },
  retrylists: () => { decksState = 'none'; loadLists(); },
  endmatch: () => { clearInterval(mTimer); match = null; render(); },
  say: b => say(V[+b.dataset.v].w),
  vpop: b => showPop(b),
  addword: b => { const i=+b.dataset.v, w=V[i].w, td=dayNum(today()); const r=S.v[w]; if (!r){ S.v[w]={b:0,d:td}; } else { r.b=0; r.d=td; } save(); hidePop(); toast('נוסף לכרטיסיות של היום'); },
  skip: () => { try { localStorage.setItem(SK,'1'); } catch(e) {} go('today'); },
  logout: async () => { const t=token; token=null; acct=null; try{localStorage.removeItem(TK);localStorage.removeItem(AK);}catch(e){} setAcct(); toast('יצאת מהחשבון. ההתקדמות נשארת גם במכשיר הזה.'); try{ await rpc('am_logout',{p_token:t}); }catch(e){} },
  askreset: () => { confirmReset = true; render(); },
  noreset: () => { confirmReset = false; render(); },
  doreset: () => { S = blank(); confirmReset = false; sess=cards=quiz=sim=null; save(); toast('ההתקדמות אופסה'); render(); }
};
document.getElementById('tabs').addEventListener('click', e => {
  if (!e.target.closest('a')) return;
  if (sess && sess.done) sess = null;
  if (cards && cards.i >= cards.queue.length) cards = null;
  if (quiz && quiz.k >= quiz.items.length) quiz = null;
  if (sim && sim.done) sim = null;
  if (match && match.over) match = null;
  setTimeout(render, 0);
});
document.addEventListener('click', e => {
  const vw = e.target.closest('.vw'); if (vw) { showPop(vw); return; }
  if (!e.target.closest('#pop')) hidePop();
});
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const f = ACT[b.dataset.act]; if (f) f(b); });
document.addEventListener('input', e => {
  if (e.target.id==='wsearch'){ wsearch = e.target.value; $('#wlist').innerHTML = listHTML(wordList()); }
  if (e.target.id==='wfin' && route==='sim' && sim && sim.phase==='run'){ sim.ans[sim.ch+'_'+sim.i] = e.target.value; }
});
document.addEventListener('submit', async e => {
  if (e.target.id==='goalf'){
    e.preventDefault();
    const d = $('#gdate').value, t = +$('#gtarget').value, m = +$('#gmins').value;
    if (!d || dayNum(d) <= dayNum(today())){ toast('בחרו תאריך מבחן עתידי'); return; }
    const keep = S.goal && S.goal.start && dayNum(S.goal.start) <= dayNum(today()) && S.goal.date===d ? S.goal.start : today();
    S.goal = {date:d, target:t, mins:m, start:keep}; editingGoal = false; save(); toast('התוכנית עודכנה'); render(); return;
  }
  if (e.target.id!=='loginf') return;
  e.preventDefault();
  const mode = (e.submitter && e.submitter.dataset.mode) || 'login';
  const u = $('#lu').value.trim(), p = $('#lp').value, err = $('#lerr');
  err.textContent = ''; e.target.querySelectorAll('button').forEach(b=>b.disabled=true);
  try {
    token = await rpc(mode==='register'?'am_register':'am_login', {p_user:u, p_pass:p});
    try { localStorage.setItem(TK, token); localStorage.setItem(SK,'1'); } catch(x) {}
    await pullRemote();
    toast(mode==='register' ? 'החשבון נוצר. ההתקדמות תישמר בענן.' : 'התחברת. ההתקדמות סונכרנה.');
    go('today');
  } catch(x) { token=null; err.textContent = errText(x); e.target.querySelectorAll('button').forEach(b=>b.disabled=false); }
});
document.addEventListener('change', e => { if (e.target.id==='rate'){ S.rate = +e.target.value; save(); } if (e.target.id==='timed'){ S.timed = e.target.checked; save(); } });
document.addEventListener('keydown', e => {
  if (e.key==='Enter' && e.target.id==='wfin' && route==='practice') { e.preventDefault(); wfCheck(); }
  if (route==='words' && cards && !e.target.closest('input')){ if (e.key===' '){ e.preventDefault(); if(!cards.show){cards.show=true;render();} } }
});

render();
setAcct();

/* ---------- account + cloud sync (Supabase) ---------- */
(async () => {
  if (!token) { if (!skipLogin()) go('login'); return; }
  try { await pullRemote(); } catch(e) { handleSyncError(e); }
})();
}
