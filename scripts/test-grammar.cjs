// Run with: node scripts/test-grammar.cjs (from repo root).
// Exercises real FAST scripts together using a small DOM shim; no external packages needed.
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const root=fs.existsSync("grammar-data.js")?"." : path.join(__dirname,"..");
const callbacks={},elements=new Map(),storage=new Map();
function element(id){if(!elements.has(id))elements.set(id,{id,innerHTML:"",textContent:"",classList:{toggle(){},add(){},remove(){},contains(){return false}},addEventListener(){},setAttribute(){},querySelector(){return null},querySelectorAll(){return []},close(){this.open=false},showModal(){this.open=true}});return elements.get(id)}
const doc={getElementById(id){if(["main-area","study-dialog","toast","grammar-results","grammar-chapter-content","lesson-footer","vocab-body"].includes(id))return element(id);return null},querySelectorAll(){return []},addEventListener(type,fn){(callbacks[type]||=[]).push(fn)}};
const context=vm.createContext({window:{scrollTo(){}},document:doc,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},location:{hash:"#grammar"},setTimeout,clearTimeout,console});
const files=["core.js","course.js","chapters-32-41.js","chapters-42-51.js","chapters-52-60.js","coverage-01-10.js","coverage-11-30.js","coverage-31-60.js","chapters-61-64.js","audio-map.js","mosa-vocab-reuse.js","grammar-data.js","grammar.js","app.js"];
for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),context,{filename:f});
const run=s=>vm.runInContext(s,context);
function click(dataset){for(const fn of callbacks.click)fn({target:{closest(){return {dataset,disabled:false}}},preventDefault(){}})}
function main(){return element("main-area").innerHTML}
function body(){return element("grammar-chapter-content").innerHTML}
assert.match(main(),/<h1>Grammar<\/h1>/);
assert.equal((element("grammar-results").innerHTML.match(/data-grammar-part=/g)||[]).length,8);
click({grammarPart:"1"});assert.match(main(),/Nouns &amp; Descriptions/);
assert.equal((main().match(/data-grammar-chapter=/g)||[]).length,8);
click({grammarChapter:"10"});assert.match(main(),/The iḍāfa/);assert.match(main(),/FAST in context/);
click({grammarAction:"bookmark"});click({grammarAction:"complete"});assert(run("grammarPrefs.saved.includes(10) && grammarPrefs.done.includes(10)"));
assert(JSON.parse(storage.get("mosa-fast-grammar-v1")).done.includes(10));
click({grammarPref:"harakat"});assert.equal(run("grammarPrefs.harakat"),false);assert.equal(run("grammarAr('كِتَابٌ')"),"كتاب");click({grammarPref:"harakat"});
click({grammarAction:"practice"});assert.match(main(),/Knowledge check/);
let correct=run("grammarOptions(grammarCurrent(),0).indexOf(grammarCurrent().quiz[0][1])");
click({grammarQuiz:"0",grammarOption:String(correct)});assert.match(body(),/Correct!/);
click({grammarReveal:"0"});assert.match(body(),/Hide answer/);
for(const j of run("grammarSentence(grammarCurrent()).tokens.map((_,i)=>i)"))click({grammarPick:String(j)});
click({grammarAction:"arrange-check"});assert(run("grammarPracticeFor(grammarCurrent()).arrangement"));
click({grammarAction:"retry"});assert.equal(run("Object.keys(grammarPracticeFor(grammarCurrent()).answers).length"),0);
click({grammarAction:"read"});click({grammarContext:"10"});
assert.equal(run("state.view"),"lessons");assert.equal(run("lesson().id"),"customs");assert.equal(run("sectionIndex()"),2);
click({view:"grammar"});assert.match(main(),/1 of 56 chapters complete/);
for(const fn of callbacks.input)fn({target:{id:"grammar-search",value:"subjunctive"}});assert.match(element("grammar-results").innerHTML,/The subjunctive mood/);
click({grammarAction:"home"});click({grammarAction:"saved-only"});assert.equal((element("grammar-results").innerHTML.match(/data-grammar-chapter=/g)||[]).length,1);
const counts=run(`(()=>{
 let counts={chapters:0,worked:0,quiz:0,refs:0,context:0,existingAudio:0,arrange:0};
 for(const c of grammarBook.chapters){grammarOpen(c.id);const read=main.innerHTML;
  if(!read.includes("FAST in context"))throw Error("Missing context "+c.id);
  counts.context++;counts.chapters++;counts.worked+=c.examples.length;counts.quiz+=c.quiz.length;
  if(c.reference){counts.refs++;if(c.reference.rows.some(r=>r.length!==c.reference.head.length))throw Error("Reference table mismatch "+c.id)}
  if(read.includes("grammar-context-actions")&&read.includes("data-speak="))counts.existingAudio++;
  if(c.quiz.some(q=>q.length!==5||new Set(q.slice(1,4)).size!==3))throw Error("Invalid quiz "+c.id);
  grammarMode="practice";renderGrammar();if(!main.innerHTML.includes("Sentence construction"))throw Error("Missing arrangement "+c.id);counts.arrange++;
 }
 return counts;
})()`);
assert.equal(counts.chapters,56);assert.equal(counts.worked,190);assert.equal(counts.quiz,112);assert.equal(counts.refs,29);assert.equal(counts.context,56);assert.equal(counts.arrange,56);
click({view:"vocabulary"});assert.match(main(),/<h1>Vocabulary<\/h1>/);assert.match(element("vocab-body").innerHTML,/vocab-list-row/);
click({view:"lessons"});assert.equal((main().match(/data-lesson=/g)||[]).length,64);
console.log(JSON.stringify(counts,null,2));
