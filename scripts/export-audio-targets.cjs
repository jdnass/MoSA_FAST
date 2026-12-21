"use strict";
global.window=global;
require("../core.js");
require("../course.js");
require("../chapters-32-41.js");
require("../chapters-42-51.js");
require("../chapters-52-60.js");
require("../coverage-01-10.js");
require("../coverage-11-30.js");
require("../coverage-31-60.js");
require("../chapters-61-64.js");
const scopes = new Set(["conversations","all","verify","english-unit-1"]);
const scope = process.argv[2] || "conversations";
if (!scopes.has(scope)) throw new Error("Unknown generation scope");
// These exact vocabulary matches already have immutable MoSA recordings; never bill for them again.
if(scope==="all") require("../mosa-vocab-reuse.js");
const targets = [];
for(const l of MOSA_LESSONS) {
  if(scope==="english-unit-1"&&l.id!=="arabic-language")continue;
  for(const s of l.sections) {
    for(const m of s.lines) {
      if(s.kind==="sentences" ? m.speaker!=="narrator" : !["james","other"].includes(m.speaker)) throw new Error("Unknown speaker");
      const voice = m.speaker === "narrator" ? (l.narratorVoice || "vocab") : m.speaker === "james" ? "me" : l.partnerVoice;
      if(!voice) throw new Error("Assign a voice to this conversation partner");
      if(scope==="english-unit-1"){
        if(typeof m.en!=="string"||!m.en.trim())throw new Error("Missing English translation in Unit 1");
        targets.push({role:"en-"+voice,text:m.en});
      } else targets.push({role:voice,text:m.ar});
    }
  }
  if(scope==="all"){
    for(const w of [...l.core,...l.supplemental]) if(!global.MOSA_REUSED_VOCAB?.[w.ar]) targets.push({role:"vocab",text:w.ar});
  }
}
const unique=[...new Map(targets.map(t=>[JSON.stringify([t.role,t.text]),t])).values()];
process.stdout.write(JSON.stringify({scope,entries:targets.length,targets:unique}));

