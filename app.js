const DATA_URL = "https://huggingface.co/datasets/jaylee8864/korean-vocabulary-5000/resolve/main/words.en.jsonl";
const TARGET_COUNT = 4500;
const DB_NAME = "korean-daily-vocab";
let words = [], visibleCount = 40, quizItems = [], quizIndex = 0, quizScore = 0;
const $ = id => document.getElementById(id);
const getSet = key => new Set(JSON.parse(localStorage.getItem(key) || "[]"));
const saveSet = (key,set) => localStorage.setItem(key,JSON.stringify([...set]));
let learned = getSet("kd-learned"), saved = getSet("kd-saved");
function normalizeLevel(s="") { const v=s.toLowerCase(); if(v.includes("begin")) return "beginner"; if(v.includes("inter")) return "intermediate"; return "advanced"; }
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore("data");r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function readCache(){try{const db=await openDB();return await new Promise(resolve=>{const r=db.transaction("data").objectStore("data").get("words");r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null);});}catch{return null;}}
async function writeCache(data){try{const db=await openDB();await new Promise(resolve=>{const tx=db.transaction("data","readwrite");tx.objectStore("data").put(data,"words");tx.oncomplete=resolve;tx.onerror=resolve;});}catch{}}
function mapRows(rows){const seen=new Set(),out=[];for(const x of rows){const ko=(x.korean_term||"").trim();if(!ko||seen.has(ko))continue;seen.add(ko);out.push({id:x.slug||ko,ko,roman:x.romanization||"",en:x.english_term||"",tag:"",context:x.context_description||"",example:x.example_sentence_korean||"",exampleEn:x.example_sentence_english||"",level:normalizeLevel(x.difficulty),category:x.category||"General"});if(out.length===TARGET_COUNT)break;}return out;}
async function loadWords(force=false){$("dailyWord").textContent="Loading vocabulary…";$("listInfo").textContent="Preparing your vocabulary collection.";if(!force){const cache=await readCache();if(cache&&cache.length>=TARGET_COUNT){words=cache;renderAll();return;}}
try{const res=await fetch(DATA_URL,{cache:force?"reload":"default"});if(!res.ok)throw new Error("Dataset download failed ("+res.status+")");const raw=await res.text();const rows=raw.split(/\r?\n/).filter(Boolean).map(line=>JSON.parse(line));const mapped=mapRows(rows);if(mapped.length<TARGET_COUNT)throw new Error("Only "+mapped.length+" unique entries were received.");words=mapped;await writeCache(words);renderAll();}catch(err){$("dailyWord").textContent="Could not load vocabulary";$("listInfo").textContent=err.message+". Check your internet connection, then press Update vocabulary.";}}
function daily(){if(!words.length)return;const d=Math.floor(Date.now()/86400000);const w=words[d%words.length];$("dailyWord").textContent=w.ko;$("dailyRoman").textContent=w.roman;$("dailyMeaning").textContent=w.en;$("dailyExample").textContent=w.example;$("dailyExampleMeaning").textContent=w.exampleEn;}
function speak(text){if(!("speechSynthesis"in window))return;const u=new SpeechSynthesisUtterance(text);u.lang="ko-KR";speechSynthesis.cancel();speechSynthesis.speak(u);}
function renderStats(){$("totalCount").textContent=words.length.toLocaleString();$("learnedCount").textContent=learned.size;$("savedCount").textContent=saved.size;}
function makeCard(w){
  const el=document.createElement("article");el.className="word";
  const inner=document.createElement("div");inner.className="word-inner";
  const front=document.createElement("div");front.className="word-face word-front";
  const frontTitle=document.createElement("h3");frontTitle.textContent=w.ko;
  const frontLevel=document.createElement("div");frontLevel.className="meta";frontLevel.textContent=w.level+" · "+w.category;
  const hint=document.createElement("div");hint.className="tap-hint";hint.textContent="Tap card to reveal meaning";
  front.append(frontTitle,frontLevel,hint);
  const back=document.createElement("div");back.className="word-face word-back";
  const h=document.createElement("h3");h.textContent=w.ko;
  const roman=document.createElement("div");roman.className="meta";roman.textContent=w.roman;
  const meaning=document.createElement("div");meaning.className="translation";meaning.textContent=w.en;
  const context=document.createElement("div");context.className="meta";context.textContent=w.context;
  const ex=document.createElement("p");ex.className="ex";ex.textContent=w.example+(w.exampleEn?" — "+w.exampleEn:"");
  const actions=document.createElement("div");actions.className="actions";
  const audio=document.createElement("button");audio.textContent="🔊";audio.title="Pronounce";audio.onclick=e=>{e.stopPropagation();speak(w.ko);};
  const fav=document.createElement("button");fav.textContent=saved.has(w.id)?"★":"☆";fav.title="Save word";fav.onclick=e=>{e.stopPropagation();saved.has(w.id)?saved.delete(w.id):saved.add(w.id);saveSet("kd-saved",saved);renderAll();};
  const done=document.createElement("button");done.textContent=learned.has(w.id)?"✓":"＋";done.title="Mark learned";done.onclick=e=>{e.stopPropagation();learned.has(w.id)?learned.delete(w.id):learned.add(w.id);saveSet("kd-learned",learned);renderAll();};
  actions.append(audio,fav,done);back.append(actions,h,roman,meaning,context,ex);
  inner.append(front,back);el.append(inner);
  el.setAttribute("role","button");el.setAttribute("tabindex","0");el.setAttribute("aria-label","Korean word flashcard. Activate to reveal meaning.");
  const flip=()=>{el.classList.toggle("is-flipped");el.setAttribute("aria-pressed",String(el.classList.contains("is-flipped")));};
  el.addEventListener("click",flip);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip();}});
  return el;
}
function filtered(){const q=$("search").value.trim().toLowerCase(),level=$("level").value,cat=$("category").value;return words.filter(w=>(level==="all"||w.level===level)&&(cat==="all"||w.category===cat)&&(!q||[w.ko,w.roman,w.en,w.category].some(v=>v.toLowerCase().includes(q))));}
function renderLibrary(){const list=filtered(),root=$("wordList");root.replaceChildren();$("listInfo").textContent=`Showing ${Math.min(visibleCount,list.length).toLocaleString()} of ${list.length.toLocaleString()} matching words`;list.slice(0,visibleCount).forEach(w=>root.append(makeCard(w)));if(!list.length)root.innerHTML='<p class="no-results">No matching words found.</p>';$("loadMore").classList.toggle("hidden",visibleCount>=list.length);}
function renderSaved(){const root=$("savedList");root.replaceChildren();const items=words.filter(w=>saved.has(w.id));if(!items.length){root.innerHTML='<p class="no-results">No saved words yet. Tap ☆ on a vocabulary card to save one.</p>';return;}items.forEach(w=>root.append(makeCard(w)));}
function renderAll(){daily();renderStats();renderLibrary();renderSaved();const cats=[...new Set(words.map(w=>w.category))].sort();$("category").innerHTML='<option value="all">All categories</option>'+cats.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function startQuiz(){if(words.length<5)return;quizItems=[...words].sort(()=>Math.random()-.5).slice(0,5);quizIndex=0;quizScore=0;showQuestion();}
function showQuestion(){const w=quizItems[quizIndex];$("quizProgress").textContent=`Question ${quizIndex+1} of 5 · Score ${quizScore}`;$("quizQuestion").textContent=w.ko;$("quizFeedback").textContent="";$("nextQuestion").classList.add("hidden");const options=[w,...words.filter(x=>x.id!==w.id).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);const root=$("quizOptions");root.replaceChildren();options.forEach(o=>{const b=document.createElement("button");b.textContent=o.en;b.onclick=()=>{root.querySelectorAll("button").forEach(btn=>btn.disabled=true);if(o.id===w.id){quizScore++;b.classList.add("correct");$("quizFeedback").textContent="Correct! 잘했어요!";}else{b.classList.add("wrong");$("quizFeedback").textContent="Correct answer: "+w.en;}$("quizProgress").textContent=`Question ${quizIndex+1} of 5 · Score ${quizScore}`;$("nextQuestion").textContent=quizIndex===4?"Finish quiz":"Next question";$("nextQuestion").classList.remove("hidden");};root.append(b);});}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));["library","quiz","saved"].forEach(id=>$(id).classList.toggle("hidden",id!==b.dataset.tab));if(b.dataset.tab==="quiz")startQuiz();});
$("search").oninput=()=>{visibleCount=40;renderLibrary();};$("level").onchange=()=>{visibleCount=40;renderLibrary();};$("category").onchange=()=>{visibleCount=40;renderLibrary();};$("loadMore").onclick=()=>{visibleCount+=40;renderLibrary();};$("speakDaily").onclick=()=>speak($("dailyWord").textContent);$("refreshData").onclick=()=>loadWords(true);$("nextQuestion").onclick=()=>{if(quizIndex===4){$("quizQuestion").textContent=`You scored ${quizScore} out of 5!`; $("quizOptions").replaceChildren();$("quizFeedback").textContent="Keep practicing a little every day."; $("nextQuestion").classList.add("hidden");}else{quizIndex++;showQuestion();}};
if("serviceWorker"in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("service-worker.js").catch(()=>{});
loadWords();