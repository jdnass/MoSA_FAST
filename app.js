"use strict";
const lessons=window.MOSA_LESSONS;
const main=document.getElementById("main-area");
const dialog=document.getElementById("study-dialog");
const KEY="mosa-fast-study-v1";
const defaults={view:"lessons",lesson:0,sections:{},dialogueEnglish:true,harakat:true,lessonPlaybackScope:"sublesson",collections:["standard"],lessonFilters:[],strengthFilters:[],vocabMode:"list",vocabArabic:true,vocabEnglish:true,vocabTranslit:true,front:"ar",completed:{},ratings:{}};
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch{}
let state={...defaults,...saved,sections:{...defaults.sections,...saved.sections},completed:{...saved.completed},ratings:{...saved.ratings}};
if(!saved.collections && saved.collection)state.collections=saved.collection==="all"?["standard","extended"]:saved.collection==="supplemental"?["extended"]:["standard"];
state.collections=Array.isArray(state.collections)?state.collections.filter(c=>["standard","extended"].includes(c)):["standard"];
state.lessonFilters=Array.isArray(state.lessonFilters)?state.lessonFilters.filter(id=>lessons.some(l=>l.id===id)):[];
state.strengthFilters=Array.isArray(state.strengthFilters)?state.strengthFilters.filter(s=>["Strong","Medium","Weak","Unrated"].includes(s)):[];
const savedLessonId=typeof saved.lesson==="number"?["customs","exchange"][saved.lesson]:saved.lesson;
state.lesson=Math.max(0,lessons.findIndex(l=>l.id===savedLessonId));
if(!["lessons","vocabulary"].includes(state.view))state.view="lessons";
if(!["list","flashcards"].includes(state.vocabMode))state.vocabMode="list";
if(!["sublesson","lesson"].includes(state.lessonPlaybackScope))state.lessonPlaybackScope="sublesson";
let openThread=false,flashIndex=0,flipped=false,search="",sheetType="",toastTimer;
const esc=x=>String(x??"").replace(/[&<>"']/g,z=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]));
const bare=x=>String(x).replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]/g,"");
const norm=x=>bare(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[أإآ]/g,"ا").replace(/ـ/g,"");
const showAr=x=>esc(state.harakat?x:bare(x));
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify({...state,lesson:lesson().id}))}catch{}};
const lesson=()=>lessons[state.lesson];
const sectionIndex=()=>Math.min(lesson().sections.length-1,Math.max(0,+state.sections[lesson().id]||0));
const completionKey=(l,i)=>l.id+":"+i;
const lessonDone=l=>l.sections.filter((s,i)=>state.completed[completionKey(l,i)]).length;
const label=l=>l.id==="customs"?"Customs":l.id==="exchange"?"Currency exchange":l.title;
const partner=(l,s)=>s?.role||(l.id==="exchange"?"Exchange clerk":l.role);
const voiceFor=(l,m)=>m.speaker==="narrator"?(l.narratorVoice||"vocab"):m.speaker==="james"?"me":l.partnerVoice;
function notify(message){const box=document.getElementById("toast");box.textContent=message;box.className="toast";clearTimeout(toastTimer);toastTimer=setTimeout(()=>{box.textContent=""},3400)}
function scrollTop(){window.scrollTo({top:0,behavior:"instant"})}
function selectView(v){if(!["lessons","vocabulary"].includes(v))return;stopAudio();closeSheet();state.view=v;openThread=false;flashIndex=0;flipped=false;persist();render();scrollTop()}
function selectLesson(i){if(!lessons[i])return;stopAudio();state.lesson=i;state.view="lessons";openThread=true;persist();render();scrollTop()}
function selectSection(i){const l=lesson();if(!l.sections[i])return;stopAudio();state.sections[l.id]=i;persist();render();scrollTop()}
function prevNext(delta){const l=lesson(),i=sectionIndex()+delta;if(i>=0&&i<l.sections.length)selectSection(i);else if(lessons[state.lesson+delta]){state.lesson+=delta;selectSection(delta===1?0:lesson().sections.length-1)}}
function toggleComplete(){const key=completionKey(lesson(),sectionIndex());state.completed[key]=!state.completed[key];persist();renderLessonFooter()}
const icon=(name)=>{
 const paths={
  filter:'<path d="M3 4h18l-7 8v7l-4 2v-9z"/>',
  audio:'<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="4" height="7" rx="1.5"/><rect x="17" y="12" width="4" height="7" rx="1.5"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13"/><path d="M3 5h.01M3 12h.01M3 19h.01" stroke-width="3"/>',
  card:'<rect x="7" y="6" width="14" height="15" rx="2"/><path d="M17 6V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h2"/>',
  gear:'<path d="M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8z"/><path d="M10 2h4l.7 2.2 2 .9 2.1-1 2.8 2.8-1 2.1.9 2L23 12v2l-2.3.7-.9 2 1 2.1-2.8 2.8-2.1-1-2 .9L14 23h-4l-.7-2.2-2-.9-2.1 1-2.8-2.8 1-2.1-.9-2L1 14v-4l2.3-.7.9-2-1-2.1L6 2.4l2.1 1 2-.9z" transform="translate(1 1) scale(.9)"/>',
  passport:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="11" r="4"/><path d="M8 11h8M12 7c-1.5 2.8-1.5 5.2 0 8M12 7c1.5 2.8 1.5 5.2 0 8M9 18h6"/>',
  money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01" stroke-width="3"/>',
  right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',
  messages:'<path d="M21 11.5a8 8 0 0 1-8 8H7l-4 2v-6a8 8 0 0 1 8-12h2a8 8 0 0 1 8 8Z"/><path d="M8 10h8M8 14h5"/>',
  book:'<path d="M12 5v16M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z"/>',
  volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
  play:'<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>'
 };
 return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||"")+'</svg>';
};
function renderShell(){
 document.querySelectorAll("[data-view]").forEach(el=>{if(el.classList.contains("brand"))return;const active=el.dataset.view===state.view;el.classList.toggle("active",active);el.setAttribute("aria-current",active?"page":"false")});
}
const toggleButton=(name,label,on)=>'<button class="setting '+(on?'active':'')+'" data-toggle="'+name+'" aria-pressed="'+on+'">'+esc(label)+'</button>';
function audioButton(ar,voice="vocab"){return '<button class="audio-btn" data-speak="'+esc(ar)+'" data-voice="'+esc(voice)+'" aria-label="Listen to Arabic" title="Play ElevenLabs audio">'+icon("volume")+'</button>'}
const subjectIcons={"arabic-language":"🗣️","taxi-rideshare":"🚕","hotel":"🏨","restaurants-cafes":"🍽️","directions":"🧭","numbers-measurements":"🔢","time":"⏰","safety":"🛟","pharmacy":"💊","hospital":"🏥","police-lost-property":"👮","airport-flying":"✈️","train-station":"🚆","bus-station":"🚌","traffic-road-signs":"🚦","technology":"💻","phone-appointments":"📞","banking-personal-finances":"🏦","grocery-shopping":"🛒","clothing-shopping":"👕","souvenir-shopping":"🎁","tourism-travel":"🗺️","the-weather":"🌤️","city-activities":"🎭","nature-activities":"🏞️","barber":"💈","sending-package-mail":"📦","natural-disasters":"🌪️","small-talk":"💬"};
const threadIcon=l=>l.id==="exchange"?icon("money"):l.id==="customs"?icon("passport"):l.icon||subjectIcons[l.id]?'<span class="subject-emoji" aria-hidden="true">'+esc(l.icon||subjectIcons[l.id])+'</span>':icon("book");
function renderInbox(){
 main.innerHTML='<header class="page-header"><h1>Lessons</h1></header><div class="thread-list">'+lessons.map((l,i)=>'<button class="thread" data-lesson="'+i+'"><span class="thread-icon '+(l.id==="exchange"?"exchange":"")+'">'+threadIcon(l)+'</span><span>'+esc(label(l))+'</span><span class="thread-chevron">'+icon("right")+'</span></button>').join("")+'</div>';
}
function lessonPlaybackControls(){
 return '<div class="lesson-playback"><div class="lesson-playback-options"><label class="playback-scope-label" for="lesson-playback-scope">Playback range</label><select id="lesson-playback-scope" data-select="lesson-playback-scope"><option value="sublesson" '+(state.lessonPlaybackScope==="sublesson"?'selected':'')+'>Current sublesson</option><option value="lesson" '+(state.lessonPlaybackScope==="lesson"?'selected':'')+'>Entire lesson</option></select></div><button id="lesson-playback-button" class="btn primary lesson-playback-button" data-action="lesson-playback" aria-pressed="false">'+icon("play")+' Play audio</button><div id="lesson-playback-status" class="lesson-playback-status" role="status" aria-live="polite"></div></div>';
}
function renderLesson(){
 if(!openThread){renderInbox();return}
 const l=lesson(),i=sectionIndex(),s=l.sections[i];
 main.innerHTML='<button class="back" data-action="back">'+icon("left")+' Lessons</button><header class="page-header conversation-heading"><h1>'+esc(label(l))+'</h1><div class="settings">'+toggleButton("dialogueEnglish","English",state.dialogueEnglish)+toggleButton("harakat","Harakat",state.harakat)+'</div></header><div class="section-select-wrap"><label for="section-select">Sublesson</label><select id="section-select" data-select="section">'+l.sections.map((x,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+esc(x.title)+(state.completed[completionKey(l,j)]?' ✓':'')+'</option>').join("")+'</select></div>'+lessonPlaybackControls()+'<div class="chat'+(s.kind==="sentences"?' sentence-list':'')+'"'+(s.kind==="sentences"?' aria-label="Supplemental sentences"':'')+'>'+s.lines.map((m,lineIndex)=>{
   if(s.kind==="sentences")return '<article class="message sentence" data-line-index="'+lineIndex+'"><div class="bubble"><div class="arabic-text" lang="ar" dir="rtl">'+showAr(m.ar)+'</div>'+(state.dialogueEnglish?'<div class="message-en">'+esc(m.en)+'</div>':'')+'</div><div class="bubble-tools">'+audioButton(m.ar,voiceFor(l,m))+'</div></article>';
   const mine=m.speaker==="james";
   return '<article class="message '+(mine?'mine':'')+'" data-line-index="'+lineIndex+'"><span class="message-label">'+(mine?'Me':esc(partner(l,s)))+'</span><div class="bubble"><div class="arabic-text" lang="ar" dir="rtl">'+showAr(m.ar)+'</div>'+(state.dialogueEnglish?'<div class="message-en">'+esc(m.en)+'</div>':'')+'</div><div class="bubble-tools">'+audioButton(m.ar,voiceFor(l,m))+'</div></article>';
 }).join("")+'</div>'+(l.note?'<p class="chat-note">'+esc(l.note)+'</p>':'')+'<div id="lesson-footer" class="section-footer"></div>';
 renderLessonFooter();
 updateLessonPlaybackUI();
}
function renderLessonFooter(){const f=document.getElementById("lesson-footer");if(!f)return;const l=lesson(),i=sectionIndex(),done=!!state.completed[completionKey(l,i)],first=state.lesson===0&&i===0,last=state.lesson===lessons.length-1&&i===l.sections.length-1;
 f.innerHTML='<button class="btn" data-action="previous" '+(first?'disabled':'')+'>Previous</button><span class="footer-index">'+(i+1)+' / '+l.sections.length+'</span><div class="footer-right"><button class="btn '+(done?'complete':'')+'" data-action="complete" aria-pressed="'+done+'">'+(done?'✓ Completed':'Mark complete')+'</button><button class="btn primary" data-action="'+(last?'to-vocab':'next')+'">'+(last?'Vocabulary':'Next')+'</button></div>';
}
function deckWords(){
 const collections=state.collections.length?state.collections:["standard","extended"],seen=new Set(),words=[];
 for(const l of lessons){
  if(state.lessonFilters.length&&!state.lessonFilters.includes(l.id))continue;
  const candidates=[...(collections.includes("standard")?l.core:[]),...(collections.includes("extended")?l.supplemental:[])];
  for(const w of candidates){
   const key=w.kind+"|"+norm(w.ar)+"|"+norm(w.en);
   if(seen.has(key))continue;seen.add(key);words.push(w);
  }
 }
 return words.filter(w=>(!state.strengthFilters.length||state.strengthFilters.includes(state.ratings[w.id]||"Unrated"))&&(!search.trim()||norm(w.ar+" "+w.en+" "+w.tr).includes(norm(search.trim()))));
}
function ratings(w){return '<div class="rating" aria-label="Confidence for '+esc(w.en)+'">'+["Strong","Medium","Weak"].map(r=>'<button class="'+r.toLowerCase()+' '+(state.ratings[w.id]===r?'selected':'')+'" data-rating="'+r+'" data-word="'+esc(w.id)+'" aria-pressed="'+(state.ratings[w.id]===r)+'">'+r+'</button>').join("")+'</div>'}
function toolbarButton(action,ico,title,extra=""){return '<button class="toolbar-button" data-action="'+action+'" aria-label="'+esc(title)+'" title="'+esc(title)+'">'+icon(ico)+extra+'</button>'}
function renderVocab(){
 const count=state.collections.length+state.lessonFilters.length+state.strengthFilters.length;
 main.innerHTML='<header class="page-header vocab-heading"><h1>Vocabulary</h1><div class="toolbar" aria-label="Vocabulary controls">'+toolbarButton("filter","filter","Filter vocabulary",count?'<span class="filter-badge">'+count+'</span>':'')+toolbarButton("audio-sheet","audio","Vocabulary audio")+toolbarButton("mode",state.vocabMode==="list"?"card":"list",state.vocabMode==="list"?"Switch to card view":"Switch to list view")+toolbarButton("settings","gear","Vocabulary settings")+'</div></header><div id="vocab-body"></div>';
 renderVocabBody();
}
function renderVocabBody(){
 const host=document.getElementById("vocab-body");if(!host)return;const words=deckWords();
 if(!words.length){host.innerHTML='<div class="empty">No matching words.<button class="btn" data-action="filter">Change filters</button></div>';return}
 if(state.vocabMode==="list"){
  host.innerHTML='<section class="vocab-list" aria-label="Vocabulary list">'+words.map(w=>'<button class="vocab-list-row" data-speak="'+esc(w.ar)+'" data-voice="vocab" aria-label="Listen to '+esc(w.en)+'"><span class="list-en">'+(state.vocabEnglish?esc(w.en):'')+'</span><span class="list-ar" lang="ar" dir="rtl">'+(state.vocabArabic?showAr(w.ar):'')+'</span><span class="list-tr">'+(state.vocabTranslit?esc(w.tr):'')+'</span></button>').join("")+'</section>';
  return;
 }
 flashIndex=Math.max(0,Math.min(words.length-1,flashIndex));const w=words[flashIndex],arFront=state.front==="ar",useAr=flipped?!arFront:arFront;
 host.innerHTML='<div class="flash-wrap"><div class="flash-top"><span>Card '+(flashIndex+1)+' of '+words.length+'</span><span class="collection-label">'+(w.kind==="supplemental"?"Extended":"Standard")+'</span></div><button class="flash" data-action="flip" aria-label="Flip vocabulary card">'+(useAr?'<div class="word-ar" lang="ar" dir="rtl">'+showAr(w.ar)+'</div>':'<div class="word-en">'+esc(w.en)+'</div>')+(flipped&&state.vocabTranslit?'<div class="word-tr">'+esc(w.tr)+'</div>':'')+'<span class="flash-hint">'+(flipped?'Tap to see front':'Tap to reveal')+'</span></button><div class="flash-controls"><button class="btn" data-action="card-prev" '+(!flashIndex?'disabled':'')+'>Previous</button>'+audioButton(w.ar)+'<button class="btn primary" data-action="card-next" '+(flashIndex===words.length-1?'disabled':'')+'>Next</button></div><div class="flash-rating"><span>How well do you know this word?</span>'+ratings(w)+'</div></div>';
}
const chip=(group,value,title,selected)=>'<button class="chip '+(selected?'active':'')+'" data-filter="'+esc(group)+'" data-value="'+esc(value)+'" aria-pressed="'+selected+'">'+esc(title)+'</button>';
function renderSheet(){
 const header=title=>'<header class="sheet-head"><h2>'+title+'</h2><button class="toolbar-button" data-action="close-sheet" aria-label="Close">'+icon("close")+'</button></header>';
 if(sheetType==="filter"){
   dialog.innerHTML=header("Filter vocabulary")+'<div class="sheet-content"><label class="search-label" for="word-search">Search</label><input id="word-search" type="search" placeholder="Search English or Arabic" value="'+esc(search)+'"><h3>Collections</h3><div class="chips">'+[["standard","Standard"],["extended","Extended"]].map(([v,t])=>chip("collections",v,t,state.collections.includes(v))).join("")+'</div><h3>Lessons</h3><div class="chips">'+lessons.map(l=>chip("lessonFilters",l.id,label(l),state.lessonFilters.includes(l.id))).join("")+'</div><h3>Word strength</h3><div class="chips">'+["Strong","Medium","Weak","Unrated"].map(r=>chip("strengthFilters",r,r,state.strengthFilters.includes(r))).join("")+'</div></div><footer class="sheet-footer"><button class="btn" data-action="clear-filters">Clear all</button><button class="btn primary" data-action="close-sheet">Done · <span id="filtered-count">'+deckWords().length+'</span> words</button></footer>';
 }else if(sheetType==="settings"){
   dialog.innerHTML=header("Study options")+'<div class="sheet-content"><h3>Show in list</h3><div class="chips">'+toggleButton("vocabEnglish","English",state.vocabEnglish)+toggleButton("vocabArabic","Arabic",state.vocabArabic)+toggleButton("vocabTranslit","Transliteration",state.vocabTranslit)+'</div><h3>Arabic</h3><div class="chips">'+toggleButton("harakat","Harakat",state.harakat)+'</div><h3>Flashcard front</h3><div class="chips">'+chip("front","ar","Arabic",state.front==="ar")+chip("front","en","English",state.front==="en")+'</div></div><footer class="sheet-footer"><button class="btn primary" data-action="close-sheet">Done</button></footer>';
 }else if(sheetType==="audio"){
   const words=deckWords(),available=words.filter(w=>recordingPath(w.ar,"vocab")).length;
   dialog.innerHTML=header("Vocabulary audio")+'<div class="sheet-content"><p class="muted">'+available+' of '+words.length+' selected words have recordings.</p><p id="audio-status">'+(queue.length?'Playing vocabulary…':'Play the filtered words in order, twice per word.')+'</p></div><footer class="sheet-footer"><button class="btn" data-action="stop-queue">Stop</button><button class="btn primary" data-action="start-queue" '+(!available?'disabled':'')+'>Play</button></footer>';
 }
}
function openSheet(type){sheetType=type;renderSheet();if(!dialog.open)dialog.showModal()}
function closeSheet(){if(dialog.open)dialog.close();sheetType=""}
function updateFilterCount(){const target=document.getElementById("filtered-count");if(target)target.textContent=deckWords().length}
function render(){renderShell();if(state.view==="vocabulary")renderVocab();else renderLesson()}
let talking=null,player=null,queue=[],queueIndex=0,queueTimer=null,lessonRun=null;
function recordingPath(ar,voice){return window.MOSA_FAST_AUDIO?.[voice]?.[ar]||null}
function stopAudio(lessonMessage="Playback stopped."){
 const wasLesson=!!lessonRun;lessonRun=null;
 clearTimeout(queueTimer);queueTimer=null;queue=[];queueIndex=0;
 if(player){const old=player;player=null;old.onended=null;old.onerror=null;old.pause();old.removeAttribute("src");old.load()}
 if(talking)talking.classList.remove("active");talking=null;
 const status=document.getElementById("audio-status");if(status)status.textContent="Playback stopped.";
 if(wasLesson){updateLessonPlaybackUI();const lessonStatus=document.getElementById("lesson-playback-status");if(lessonStatus)lessonStatus.textContent=lessonMessage}
}
function speak(ar,voice,button){
 if(talking===button){stopAudio();return}stopAudio();
 const path=recordingPath(ar,voice);
 if(!path){notify("This ElevenLabs recording has not been generated yet.");return}
 const audio=new Audio(path);player=audio;talking=button;button.classList.add("active");
 audio.onended=()=>{if(player===audio)stopAudio()};
 audio.onerror=()=>{if(player===audio){stopAudio();notify("Could not load this recording. Check your connection.")}};
 audio.play().catch(()=>{if(player===audio){stopAudio();notify("Could not play this recording.")}});
}
function conversationPlaylist(l,scope,currentIndex){
 const selected=scope==="lesson"?l.sections.map((_,i)=>i):[currentIndex];
 return selected.flatMap(section=>l.sections[section].lines.map((m,line)=>({section,line,ar:m.ar,voice:voiceFor(l,m),path:recordingPath(m.ar,voiceFor(l,m))})));
}
function updateLessonPlaybackUI(){
 const button=document.getElementById("lesson-playback-button"),select=document.getElementById("lesson-playback-scope"),status=document.getElementById("lesson-playback-status");
 if(!button||!select||!status)return;
 const active=lessonRun&&lessonRun.lessonId===lesson().id;
 button.innerHTML=active?icon("stop")+" Stop audio":icon("play")+" Play audio";
 button.setAttribute("aria-pressed",String(!!active));select.disabled=!!active;
 button.closest(".lesson-playback")?.classList.toggle("is-playing",!!active);
 main.querySelectorAll(".message.playing").forEach(el=>el.classList.remove("playing"));
 if(!active){status.textContent="";return}
 const item=lessonRun.items[lessonRun.index];
 if(!item){status.textContent="";return}
 status.textContent=lesson().sections[item.section].title+" · "+(lessonRun.index+1)+" / "+lessonRun.items.length;
 const row=main.querySelector('[data-line-index="'+item.line+'"]');
 if(row&&item.section===sectionIndex())row.classList.add("playing");
}
function startLessonPlayback(){
 if(lessonRun){stopAudio();return}
 if(state.view!=="lessons"||!openThread)return;
 stopAudio();
 const l=lesson(),scope=state.lessonPlaybackScope,items=conversationPlaylist(l,scope,sectionIndex());
 if(!items.length){notify("There are no recordings in this selection.");return}
 const missing=items.filter(item=>!item.path).length;
 if(missing){notify(missing+" lesson recording"+(missing===1?" is":"s are")+" unavailable.");return}
 const audio=new Audio(),run={lessonId:l.id,scope,items,index:0};player=audio;lessonRun=run;
 const step=()=>{
  if(player!==audio||lessonRun!==run)return;
  if(run.index>=run.items.length){stopAudio("Playback complete.");return}
  const item=run.items[run.index];
  if(sectionIndex()!==item.section){state.sections[l.id]=item.section;persist();renderLesson();scrollTop()}else updateLessonPlaybackUI();
  const row=main.querySelector('[data-line-index="'+item.line+'"]');
  if(row){const bounds=row.getBoundingClientRect();if(bounds.bottom>window.innerHeight-72||bounds.top<180)row.scrollIntoView({behavior:"smooth",block:"center"})}
  audio.src=item.path;
  audio.play().catch(()=>{if(player===audio){stopAudio("Playback interrupted.");notify("Could not play this lesson recording.")}});
 };
 audio.onended=()=>{if(player===audio&&lessonRun===run){run.index++;queueTimer=setTimeout(step,450)}};
 audio.onerror=()=>{if(player===audio){stopAudio("Playback interrupted.");notify("Could not load a lesson recording. Check your connection.")}};
 step();
}
function startQueue(){
 stopAudio();queue=deckWords().filter(w=>recordingPath(w.ar,"vocab")).flatMap(w=>[w,w]);
 if(!queue.length){notify("No recordings available for the selected words.");return}
 const audio=new Audio();player=audio;
 const step=()=>{if(player!==audio)return;if(queueIndex>=queue.length){stopAudio();const s=document.getElementById("audio-status");if(s)s.textContent="Playback complete.";return}
   const w=queue[queueIndex],status=document.getElementById("audio-status");if(status)status.textContent="Playing "+(Math.floor(queueIndex/2)+1)+" / "+(queue.length/2)+" · "+w.en;
   audio.src=recordingPath(w.ar,"vocab");audio.play().catch(()=>{if(player===audio){stopAudio();notify("Could not play vocabulary audio.")}});
 };
 audio.onended=()=>{if(player===audio){queueIndex++;queueTimer=setTimeout(step,650)}};
 audio.onerror=()=>{if(player===audio){stopAudio();notify("A recording could not be loaded.")}};
 step();
}
document.addEventListener("click",ev=>{
 const b=ev.target.closest("button,a[data-view]");if(!b||b.disabled)return;const d=b.dataset;
 if(d.view){ev.preventDefault();selectView(d.view);return}
 if(d.lesson!==undefined){selectLesson(Number(d.lesson));return}
 if(d.toggle){const k=d.toggle;if(!Object.prototype.hasOwnProperty.call(defaults,k))return;
  if(["vocabArabic","vocabEnglish","vocabTranslit"].includes(k)&&state[k]&&["vocabArabic","vocabEnglish","vocabTranslit"].filter(x=>state[x]).length===1){notify("Keep at least one vocabulary field visible.");return}
  state[k]=!state[k];persist();render();if(sheetType)renderSheet();return
 }
 if(d.filter){
  if(d.filter==="front")state.front=d.value;
  else if(["collections","lessonFilters","strengthFilters"].includes(d.filter)){const values=state[d.filter];state[d.filter]=values.includes(d.value)?values.filter(v=>v!==d.value):[...values,d.value]}
  else return;
  flashIndex=0;flipped=false;persist();renderVocab();renderSheet();return
 }
 if(d.speak){speak(d.speak,d.voice||"vocab",b);return}
 if(d.rating){state.ratings[d.word]=state.ratings[d.word]===d.rating?undefined:d.rating;persist();renderVocabBody();return}
 switch(d.action){
 case "back":stopAudio();openThread=false;renderInbox();scrollTop();break;
 case "previous":prevNext(-1);break;case "next":prevNext(1);break;case "complete":toggleComplete();break;case "to-vocab":selectView("vocabulary");break;
 case "filter":openSheet("filter");break;case "settings":openSheet("settings");break;case "audio-sheet":openSheet("audio");break;
 case "close-sheet":closeSheet();break;
 case "clear-filters":state.collections=[];state.lessonFilters=[];state.strengthFilters=[];search="";flashIndex=0;flipped=false;persist();renderVocab();renderSheet();break;
 case "mode":stopAudio();state.vocabMode=state.vocabMode==="list"?"flashcards":"list";flashIndex=0;flipped=false;persist();renderVocab();break;
 case "flip":flipped=!flipped;renderVocabBody();break;
 case "card-prev":flashIndex--;flipped=false;stopAudio();renderVocabBody();break;
 case "card-next":flashIndex++;flipped=false;stopAudio();renderVocabBody();break;
 case "start-queue":startQueue();break;case "stop-queue":stopAudio();break;
 case "lesson-playback":startLessonPlayback();break;
 }
});
dialog.addEventListener("close",()=>{sheetType=""});
dialog.addEventListener("click",ev=>{if(ev.target===dialog){const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeSheet()}});
document.addEventListener("change",ev=>{
 if(ev.target.dataset.select==="section")selectSection(Number(ev.target.value));
 if(ev.target.dataset.select==="lesson-playback-scope"&&["sublesson","lesson"].includes(ev.target.value)&&!lessonRun){state.lessonPlaybackScope=ev.target.value;persist();const status=document.getElementById("lesson-playback-status");if(status)status.textContent=""}
});
document.addEventListener("input",ev=>{if(ev.target.id==="word-search"){search=ev.target.value;flashIndex=0;flipped=false;renderVocabBody();updateFilterCount()}});
if(location.hash==="#vocabulary")state.view="vocabulary";
render();
