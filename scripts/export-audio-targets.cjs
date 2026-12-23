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
const englishScopes = new Map([
  ["english-unit-1",new Set(["arabic-language"])],
  ["english-chapters-2-16",new Set(["customs","exchange","taxi-rideshare","hotel","restaurants-cafes","directions","numbers-measurements","time","safety","pharmacy","hospital","police-lost-property","airport-flying","train-station","bus-station"])],
  ["english-chapters-17-31",new Set(["traffic-road-signs","technology","phone-appointments","banking-personal-finances","grocery-shopping","clothing-shopping","souvenir-shopping","tourism-travel","the-weather","city-activities","nature-activities","barber","sending-package-mail","natural-disasters","small-talk"])],
  ["english-chapters-32-47",new Set(["family-relationships","describing-people","hobbies-fitness","daily-routines-household-chores","hygiene","visiting-friends-hospitality","feelings-opinions-decisions","holidays-celebrations","prayer-religion","ambitions","cooking-kitchen","renting-apartment","furnishing-home","home-repairs","zoo-animals","classroom-school"])],
  ["english-chapters-48-64",new Set(["university","professional-career","describing-office","business-economics-investing","geography","history","society","immigration","government-services-legal","environment","science-research","protests-media","politics-war","sports-competitions","literature-translation","grammar-in-context","dialect-recognition"])]
]);
const scopes = new Set(["conversations","all","verify",...englishScopes.keys()]);
const scope = process.argv[2] || "conversations";
if (!scopes.has(scope)) throw new Error("Unknown generation scope");
// These exact vocabulary matches already have immutable MoSA recordings; never bill for them again.
if(scope==="all") require("../mosa-vocab-reuse.js");
const targets = [];
const englishLessons=englishScopes.get(scope);
if(englishLessons&&[...englishLessons].some(id=>!MOSA_LESSONS.some(l=>l.id===id)))throw new Error("An English-generation chapter is missing");
for(const l of MOSA_LESSONS) {
  if(englishLessons&&!englishLessons.has(l.id))continue;
  for(const s of l.sections) {
    for(const m of s.lines) {
      if(s.kind==="sentences" ? m.speaker!=="narrator" : !["learner","other"].includes(m.speaker)) throw new Error("Unknown speaker");
      const voice = m.speaker === "narrator" ? (l.narratorVoice || "vocab") : m.speaker === "learner" ? "me" : l.partnerVoice;
      if(!voice) throw new Error("Assign a voice to this conversation partner");
      if(englishLessons){
        if(typeof m.en!=="string"||!m.en.trim())throw new Error("Missing English translation in "+l.id);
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

