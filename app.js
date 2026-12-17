"use strict";
const lessons=window.MOSA_LESSONS;
const main=document.getElementById("main-area"), sidebar=document.getElementById("sidebar");
const KEY="mosa-fast-study-v1";
const defaults={view:"lessons",lesson:0,sections:{customs:0,exchange:0},dialogueEnglish:true,harakat:true,collection:"core",vocabMode:"list",vocabArabic:true,vocabEnglish:true,vocabTranslit:true,front:"ar",completed:{},ratings:{}};
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch{}
let state={...defaults,...saved,sections:{...defaults.sections,...saved.sections},completed:{...saved.completed},ratings:{...saved.ratings}};
if(!lessons[state.lesson])state.lesson=0;if(!["lessons","vocabulary"].includes(state.view))state.view="lessons";
let search="",flashIndex=0,flipped=false,toastTimer;
const esc=x=>String(x??"").replace(/[&<>"']/g,z=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[z]));
const bare=x=>String(x).replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]/g,"");
const norm=x=>bare(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[أإآ]/g,"ا").replace(/ـ/g,"");
const showAr=x=>esc(state.harakat?x:bare(x));
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const lesson=()=>lessons[state.lesson];
const sectionIndex=()=>Math.min(lesson().sections.length-1,Math.max(0,+state.sections[lesson().id]||0));
const completionKey=(l,i)=>l.id+":"+i;
const lessonDone=l=>l.sections.filter((s,i)=>state.completed[completionKey(l,i)]).length;
const totalDone=()=>lessons.reduce((n,l)=>n+lessonDone(l),0);
const totalSections=lessons.reduce((n,l)=>n+l.sections.length,0);
const textCount=w=>w.core.length+w.supplemental.length;
function notify(message){const box=document.getElementById("toast");box.textContent=message;box.className="toast";clearTimeout(toastTimer);toastTimer=setTimeout(()=>{box.textContent=""},3400)}
function scrollTop(){window.scrollTo({top:0,behavior:"instant"})}
function selectLesson(i){if(!lessons[i])return;state.lesson=i;search="";flashIndex=0;flipped=false;stopAudio();persist();render();scrollTop()}
function selectSection(i){const l=lesson();if(!l.sections[i])return;state.sections[l.id]=i;state.view="lessons";stopAudio();persist();render();scrollTop()}
function selectView(v){if(!["lessons","vocabulary"].includes(v))return;state.view=v;search="";flashIndex=0;flipped=false;stopAudio();persist();render();scrollTop()}
function toggleComplete(){const key=completionKey(lesson(),sectionIndex());state.completed[key]=!state.completed[key];persist();renderShell();const bar=document.querySelector(".lesson-progress .progress-track>span"),label=document.querySelector(".lesson-progress>span:last-child");if(bar)bar.style.width=100*lessonDone(lesson())/lesson().sections.length+"%";if(label)label.textContent=lessonDone(lesson())+" of "+lesson().sections.length+" complete";renderLessonFooter()}
function prevNext(delta){const l=lesson(),i=sectionIndex()+delta;if(i>=0&&i<l.sections.length)selectSection(i);else if(lessons[state.lesson+delta]){const next=state.lesson+delta;state.lesson=next;selectSection(delta===1?0:lessons[next].sections.length-1)}}
function renderShell(){
  document.querySelectorAll("[data-view]").forEach(el=>{if(el.classList.contains("brand"))return;const active=el.dataset.view===state.view;el.classList.toggle("active",active);el.setAttribute("aria-current",active?"page":"false")});
  document.getElementById("overall-progress-text").textContent=totalDone()+" of "+totalSections+" sublessons";
  document.getElementById("overall-progress-bar").style.width=100*totalDone()/totalSections+"%";
  sidebar.innerHTML='<div class="sidebar-head"><h2>Course outline</h2><span>'+lessons.length+' lessons</span></div>'+lessons.map((l,i)=>{
    const chosen=i===state.lesson, done=lessonDone(l);
    return '<div class="lesson-nav '+(chosen?'selected':'')+'"><button class="lesson-button" data-lesson="'+i+'" '+(chosen?'aria-current="true"':'')+'><span class="lesson-num">'+(i+1)+'</span><span class="lesson-name">'+esc(l.title)+'<small>'+(state.view==="lessons"?done+' / '+l.sections.length+' completed':textCount(l)+' vocabulary entries')+'</small></span></button>'+
      (chosen&&state.view==="lessons"?'<ul class="sublist">'+l.sections.map((s,j)=>'<li><button data-section="'+j+'" class="sub-button '+(sectionIndex()===j?'active':'')+'" '+(sectionIndex()===j?'aria-current="step"':'')+'><span class="sub-dot '+(state.completed[completionKey(l,j)]?'done':'')+'">'+(state.completed[completionKey(l,j)]?'✓':j+1)+'</span><span>'+esc(s.title)+'</span></button></li>').join("")+'</ul>':"")+
      (chosen&&state.view==="vocabulary"?'<div class="side-vocab"><span><strong>'+l.core.length+'</strong> Core vocabulary</span><span><strong>'+l.supplemental.length+'</strong> Supplementary vocabulary</span></div>':"")+
      '</div>';
  }).join("");
}
function header(l,isVocab){
  return '<div class="mobile-selector"><div class="selector-row"><label for="lesson-select">Lesson</label><select id="lesson-select" data-select="lesson">'+lessons.map((x,i)=>'<option value="'+i+'" '+(i===state.lesson?'selected':'')+'>'+(i+1)+'. '+esc(x.title)+'</option>').join("")+'</select></div>'+
  (!isVocab?'<div class="selector-row"><label for="section-select">Part</label><select id="section-select" data-select="section">'+l.sections.map((s,i)=>'<option value="'+i+'" '+(i===sectionIndex()?'selected':'')+'>'+(i+1)+'. '+esc(s.title)+(state.completed[completionKey(l,i)]?' ✓':'')+'</option>').join("")+'</select></div>':"")+
  '</div><div class="page-head"><div class="head-row"><div><div class="eyebrow">Lesson '+(state.lesson+1)+(isVocab?' · Vocabulary':' · Conversation')+'</div><h1>'+esc(l.title)+'</h1><p class="head-subtitle">'+(isVocab?l.core.length+' core entries · '+l.supplemental.length+' supplementary entries':l.sections.length+' sublessons · '+esc(l.other+' — '+l.role)+' and James')+'</p></div><div class="head-ar" lang="ar" dir="rtl">'+showAr(l.arabic)+'</div></div>'+
  (!isVocab?'<div class="lesson-progress"><span class="progress-track"><span style="width:'+100*lessonDone(l)/l.sections.length+'%"></span></span><span>'+lessonDone(l)+' of '+l.sections.length+' complete</span></div>':"")+'</div>';
}
function toggleButton(name,label,on){return '<button class="setting '+(on?'active':'')+'" data-toggle="'+name+'" aria-pressed="'+on+'"><span class="checkmark">'+(on?'✓':'○')+'</span>'+label+'</button>'}
function audioButton(ar){return '<button class="audio-btn" data-speak="'+esc(ar)+'" aria-label="Listen to Arabic" title="Listen using your device’s Arabic voice"><span class="audio-icon">▶</span> Listen</button>'}
function renderLesson(){
  const l=lesson(), i=sectionIndex(), s=l.sections[i];
  main.innerHTML=header(l,false)+'<div class="section-panel"><div class="section-top"><div><div class="section-number">Sublesson '+(i+1)+' of '+l.sections.length+'</div><h2>'+esc(s.title)+'</h2></div><div class="settings">'+toggleButton("dialogueEnglish","English",state.dialogueEnglish)+toggleButton("harakat","Harakat",state.harakat)+'</div></div>'+
  '<div class="chat-meta"><span><span class="legend-dot"></span>'+esc(l.other+' · '+l.role)+'</span><span><span class="legend-dot blue"></span>James · You</span></div><div class="chat">'+s.lines.map((m,index)=>{
    const mine=m.speaker==="james";return '<article class="message '+(mine?'mine':'')+'"><span class="message-label">'+(mine?'James':esc(l.other))+'</span><div class="bubble"><div class="arabic-text" lang="ar" dir="rtl">'+showAr(m.ar)+'</div>'+(state.dialogueEnglish?'<div class="message-en">'+esc(m.en)+'</div>':'')+'</div><div class="bubble-tools">'+audioButton(m.ar)+'</div></article>';
  }).join("")+'</div>'+(l.note?'<p class="chat-note">'+esc(l.note)+'</p>':'')+'<div id="lesson-footer" class="section-footer"></div></div>';
  renderLessonFooter();
}
function renderLessonFooter(){const f=document.getElementById("lesson-footer");if(!f)return;const l=lesson(),i=sectionIndex();const done=!!state.completed[completionKey(l,i)], isFirst=state.lesson===0&&i===0,isLast=state.lesson===lessons.length-1&&i===l.sections.length-1;
  f.innerHTML='<button class="btn" data-action="previous" '+(isFirst?'disabled':'')+'>Previous</button><span class="footer-index">'+(i+1)+' / '+l.sections.length+'</span><div class="footer-right"><button class="btn '+(done?'complete':'')+'" data-action="complete" aria-pressed="'+done+'">'+(done?'✓ Completed':'Mark complete')+'</button><button class="btn primary" data-action="'+(isLast?'to-vocab':'next')+'">'+(isLast?'Vocabulary':i===l.sections.length-1?'Next lesson':'Next')+'</button></div>';
}
function deckWords(){
  const l=lesson();let words=state.collection==="all"?[...l.core,...l.supplemental]:state.collection==="supplemental"?l.supplemental:l.core;
  if(search.trim()){const q=norm(search.trim());words=words.filter(w=>norm(w.ar+" "+w.en+" "+w.tr).includes(q))}
  return words;
}
function ratings(w){return '<div class="rating" aria-label="Confidence for '+esc(w.en)+'">'+["Strong","Medium","Weak"].map(r=>'<button class="'+r.toLowerCase()+' '+(state.ratings[w.id]===r?'selected':'')+'" data-rating="'+r+'" data-word="'+esc(w.id)+'" aria-pressed="'+(state.ratings[w.id]===r)+'">'+r+'</button>').join("")+'</div>'}
function renderVocab(){
 const l=lesson();const count={core:l.core.length,supplemental:l.supplemental.length,all:textCount(l)};
 main.innerHTML=header(l,true)+'<div class="section-panel"><div class="vocab-toolbar"><div class="controls-row"><div class="segmented" aria-label="Vocabulary collection">'+[["core","Core"],["supplemental","Supplementary"],["all","All"]].map(([v,t])=>'<button class="seg '+(state.collection===v?'active':'')+'" data-collection="'+v+'" aria-pressed="'+(state.collection===v)+'">'+t+' <span class="count">'+count[v]+'</span></button>').join("")+'</div><div class="segmented" aria-label="Study mode">'+[["list","List"],["flashcards","Flashcards"]].map(([v,t])=>'<button data-mode="'+v+'" class="seg '+(state.vocabMode===v?'active':'')+'" aria-pressed="'+(state.vocabMode===v)+'">'+t+'</button>').join("")+'</div></div><div class="controls-row"><div class="search-box"><label class="visually-hidden" for="word-search">Search vocabulary</label><input id="word-search" type="search" placeholder="Search Arabic or English" value="'+esc(search)+'" autocomplete="off"></div><div class="field-toggle">'+(state.vocabMode==="list"?toggleButton("vocabArabic","Arabic",state.vocabArabic)+toggleButton("vocabEnglish","English",state.vocabEnglish)+toggleButton("vocabTranslit","Transliteration",state.vocabTranslit):'<button class="setting active" data-action="flip-front">'+(state.front==="ar"?"Arabic first":"English first")+'</button>')+toggleButton("harakat","Harakat",state.harakat)+'</div></div></div><div class="vocab-body" id="vocab-body"></div></div>';
 renderVocabBody();
}
function wordCard(w,index){const supp=w.kind==="supplemental";return '<article class="word-card '+(supp?"supp":"")+'"><div>'+(state.vocabArabic?'<div class="word-ar" lang="ar" dir="rtl">'+showAr(w.ar)+'</div>':'')+(state.vocabEnglish?'<div class="word-en">'+esc(w.en)+'</div>':'')+(state.vocabTranslit?'<div class="word-tr">'+esc(w.tr)+'</div>':'')+'</div><div class="word-meta"><span class="word-source">'+esc(w.source)+'</span>'+audioButton(w.ar)+'</div>'+ratings(w)+'</article>'}
function renderVocabBody(){
 const host=document.getElementById("vocab-body");if(!host)return;const words=deckWords();
 if(!words.length){host.innerHTML='<div class="empty"><strong>No matching words</strong>Try another search or choose a different collection.</div>';return}
 const rated=words.filter(w=>state.ratings[w.id]).length;
 if(state.vocabMode==="list"){host.innerHTML='<div class="vocab-summary">'+words.length+' '+(words.length===1?'entry':'entries')+' · '+rated+' rated</div><div class="word-grid">'+words.map(wordCard).join("")+'</div>';return}
 flashIndex=Math.max(0,Math.min(words.length-1,flashIndex));const w=words[flashIndex];const arFront=state.front==="ar", useAr=flipped?!arFront:arFront;const supp=w.kind==="supplemental";
 host.innerHTML='<div class="flash-wrap"><div class="flash-top"><span>Card '+(flashIndex+1)+' of '+words.length+'</span><span class="pill '+(supp?'supp':'')+'">'+(supp?'Supplementary':'Core vocabulary')+'</span></div><button class="flash" data-action="flip" aria-label="Flip vocabulary card">'+(useAr?'<div class="word-ar" lang="ar" dir="rtl">'+showAr(w.ar)+'</div>':'<div class="word-en">'+esc(w.en)+'</div>')+(flipped?'<div class="word-tr">'+esc(w.tr)+'</div>':'')+'<span class="flash-hint">'+(flipped?'Tap to see front':'Tap to reveal')+'</span></button><div class="flash-controls"><button class="btn" data-action="card-prev" '+(!flashIndex?'disabled':'')+'>Previous</button>'+audioButton(w.ar)+'<button class="btn primary" data-action="card-next" '+(flashIndex===words.length-1?'disabled':'')+'>Next</button></div><div class="flash-rating"><span>How well do you know this word?</span>'+ratings(w)+'</div></div>';
}
function render(){renderShell();if(state.view==="vocabulary")renderVocab();else renderLesson()}
let talking=null;
function stopAudio(){if("speechSynthesis" in window)window.speechSynthesis.cancel();if(talking)talking.classList.remove("active");talking=null}
function speak(ar,button){
 if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){notify("Audio is not available in this browser.");return}
 if(talking===button){stopAudio();return}stopAudio();
 const voices=window.speechSynthesis.getVoices(), voice=voices.find(v=>v.lang.toLowerCase().startsWith("ar"));
 if(voices.length&&!voice){notify("No Arabic text-to-speech voice is installed on this device.");return}
 const u=new SpeechSynthesisUtterance(ar);u.lang="ar";u.rate=.78;if(voice)u.voice=voice;
 talking=button;button.classList.add("active");u.onend=()=>{if(talking===button){button.classList.remove("active");talking=null}};u.onerror=()=>{if(talking===button){button.classList.remove("active");talking=null;notify("Arabic audio is unavailable on this device.")}};window.speechSynthesis.speak(u)
}
document.addEventListener("click",ev=>{
 const b=ev.target.closest("button, a[data-view]");if(!b||b.disabled)return;const d=b.dataset;
 if(d.view){ev.preventDefault();selectView(d.view);return}
 if(d.lesson!==undefined){selectLesson(Number(d.lesson));return}
 if(d.section!==undefined){selectSection(Number(d.section));return}
 if(d.toggle){const k=d.toggle;if(!Object.prototype.hasOwnProperty.call(defaults,k))return; if(["vocabArabic","vocabEnglish","vocabTranslit"].includes(k)&&state[k]&&["vocabArabic","vocabEnglish","vocabTranslit"].filter(x=>state[x]).length===1){notify("Keep at least one vocabulary field visible.");return}state[k]=!state[k];persist();if(state.view==="vocabulary")renderVocab();else renderLesson();return}
 if(d.collection){state.collection=d.collection;flashIndex=0;flipped=false;persist();renderVocab();return}
 if(d.mode){state.vocabMode=d.mode;flashIndex=0;flipped=false;persist();renderVocab();return}
 if(d.speak){speak(d.speak,b);return}
 if(d.rating){state.ratings[d.word]=state.ratings[d.word]===d.rating?undefined:d.rating;persist();renderVocabBody();return}
 switch(d.action){
 case "previous":prevNext(-1);break;case "next":prevNext(1);break;case "complete":toggleComplete();break;case "to-vocab":selectView("vocabulary");break;
 case "flip":flipped=!flipped;renderVocabBody();break;
 case "card-prev":flashIndex--;flipped=false;stopAudio();renderVocabBody();break;
 case "card-next":flashIndex++;flipped=false;stopAudio();renderVocabBody();break;
 case "flip-front":state.front=state.front==="ar"?"en":"ar";flipped=false;persist();renderVocab();break;
 }
});
document.addEventListener("change",ev=>{const s=ev.target.dataset.select;if(s==="lesson")selectLesson(Number(ev.target.value));if(s==="section")selectSection(Number(ev.target.value))});
document.addEventListener("input",ev=>{if(ev.target.id==="word-search"){search=ev.target.value;flashIndex=0;flipped=false;renderVocabBody()}});
if(location.hash==="#vocabulary")state.view="vocabulary";
render();
