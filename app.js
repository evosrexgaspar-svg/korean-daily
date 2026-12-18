const DATA_URL = "https://huggingface.co/datasets/jaylee8864/korean-vocabulary-5000/resolve/main/words.en.jsonl";
const TARGET_COUNT = 4500;
const DB_NAME = "korean-daily-vocab-v2";
let words = [], visibleCount = 40, quizItems = [], quizIndex = 0, quizScore = 0;
// Curated everyday Korean essentials are always available, even if the online dataset fails.
const CORE_WORDS = [
["먹다","meokda","to eat","Verb","밥을 먹어요.","I eat a meal."],
["마시다","masida","to drink","Verb","물을 마셔요.","I drink water."],
["자다","jada","to sleep","Verb","저는 밤에 자요.","I sleep at night."],
["일어나다","ireonada","to wake up / get up","Verb","아침 일곱 시에 일어나요.","I get up at seven in the morning."],
["가다","gada","to go","Verb","학교에 가요.","I go to school."],
["오다","oda","to come","Verb","친구가 와요.","My friend is coming."],
["보다","boda","to see / watch","Verb","영화를 봐요.","I watch a movie."],
["듣다","deutda","to listen / hear","Verb","음악을 들어요.","I listen to music."],
["말하다","malhada","to speak / talk","Verb","한국어로 말해요.","I speak in Korean."],
["읽다","ikda","to read","Verb","책을 읽어요.","I read a book."],
["쓰다","sseuda","to write / use","Verb","이름을 써요.","I write my name."],
["배우다","baeuda","to learn","Verb","한국어를 배워요.","I learn Korean."],
["공부하다","gongbuhada","to study","Verb","매일 공부해요.","I study every day."],
["일하다","ilhada","to work","Verb","오늘 일해요.","I work today."],
["운전하다","unjeonhada","to drive","Verb","아버지가 운전해요.","My father drives."],
["걷다","geotda","to walk","Verb","공원에서 걸어요.","I walk in the park."],
["뛰다","ttwida","to run","Verb","빨리 뛰어요.","I run fast."],
["사다","sada","to buy","Verb","빵을 사요.","I buy bread."],
["팔다","palda","to sell","Verb","과일을 팔아요.","I sell fruit."],
["만들다","mandeulda","to make","Verb","저녁을 만들어요.","I make dinner."],
["요리하다","yorihada","to cook","Verb","요리하는 것을 좋아해요.","I like cooking."],
["씻다","ssitda","to wash","Verb","손을 씻어요.","I wash my hands."],
["청소하다","cheongsohada","to clean","Verb","방을 청소해요.","I clean my room."],
["열다","yeolda","to open","Verb","문을 열어요.","I open the door."],
["닫다","datda","to close","Verb","창문을 닫아요.","I close the window."],
["기다리다","gidarida","to wait","Verb","여기서 기다려요.","I wait here."],
["좋아하다","joahada","to like","Verb","저는 만화를 좋아해요.","I like comics."],
["알다","alda","to know","Verb","저는 그 사람을 알아요.","I know that person."],
["모르다","moreuda","to not know","Verb","저는 몰라요.","I don't know."],
["이해하다","ihaehada","to understand","Verb","이해해요.","I understand."],
["생각하다","saenggakhada","to think","Verb","생각해 볼게요.","I'll think about it."],
["주다","juda","to give","Verb","선물을 줘요.","I give a present."],
["받다","batda","to receive / get","Verb","편지를 받아요.","I receive a letter."],
["만나다","mannada","to meet","Verb","친구를 만나요.","I meet a friend."],
["쉬다","swida","to rest","Verb","집에서 쉬어요.","I rest at home."],
["놀다","nolda","to play / hang out","Verb","친구와 놀아요.","I hang out with a friend."],
["타다","tada","to ride / take (transport)","Verb","버스를 타요.","I take the bus."],
["내리다","naerida","to get off / go down","Verb","버스에서 내려요.","I get off the bus."],
["입다","ipda","to wear (clothes)","Verb","옷을 입어요.","I put on clothes."],
["벗다","beotda","to take off (clothes)","Verb","신발을 벗어요.","I take off my shoes."],
["찾다","chatda","to find / look for","Verb","열쇠를 찾아요.","I look for the key."],
["시작하다","sijakhada","to start / begin","Verb","수업을 시작해요.","I start the class."],
["끝나다","kkeunnada","to end / finish","Verb","수업이 끝나요.","The class ends."],
["도와주다","dowajuda","to help","Verb","친구를 도와줘요.","I help my friend."],
["필요하다","piryohada","to need","Verb","도움이 필요해요.","I need help."],
["살다","salda","to live","Verb","한국에 살아요.","I live in Korea."],
["춥다","chupda","to be cold (weather)","Adjective","오늘은 추워요.","It's cold today."],
["덥다","deopda","to be hot (weather)","Adjective","여름에는 더워요.","It's hot in summer."],
["차갑다","chagapda","to be cold to the touch","Adjective","물이 차가워요.","The water is cold."],
["뜨겁다","tteugeopda","to be hot to the touch","Adjective","커피가 뜨거워요.","The coffee is hot."],
["배고프다","baegopeuda","to be hungry","Adjective","배고파요.","I'm hungry."],
["목마르다","mongmareuda","to be thirsty","Adjective","목말라요.","I'm thirsty."],
["피곤하다","pigonhada","to be tired","Adjective","오늘 정말 피곤해요.","I'm really tired today."],
["아프다","apeuda","to be sick / hurt","Adjective","머리가 아파요.","My head hurts."],
["행복하다","haengbokhada","to be happy","Adjective","행복해요.","I'm happy."],
["슬프다","seulpeuda","to be sad","Adjective","조금 슬퍼요.","I'm a little sad."],
["화나다","hwanada","to be angry","Adjective","화나지 마세요.","Please don't be angry."],
["어렵다","eoryeopda","to be difficult","Adjective","한국어는 어려워요.","Korean is difficult."],
["쉽다","swipda","to be easy","Adjective","이 문제는 쉬워요.","This question is easy."],
["크다","keuda","to be big","Adjective","집이 커요.","The house is big."],
["작다","jakda","to be small","Adjective","가방이 작아요.","The bag is small."],
["많다","manta","to be many / much","Adjective","사람이 많아요.","There are many people."],
["적다","jeokda","to be few / little","Adjective","시간이 적어요.","There is little time."],
["빠르다","ppareuda","to be fast","Adjective","자동차가 빨라요.","The car is fast."],
["느리다","neurida","to be slow","Adjective","인터넷이 느려요.","The internet is slow."],
["예쁘다","yeppeuda","to be pretty","Adjective","꽃이 예뻐요.","The flower is pretty."],
["아름답다","areumdapda","to be beautiful","Adjective","풍경이 아름다워요.","The scenery is beautiful."],
["좋다","jota","to be good","Adjective","날씨가 좋아요.","The weather is good."],
["나쁘다","nappeuda","to be bad","Adjective","기분이 나빠요.","I feel bad."],
["맛있다","masitda","to be delicious","Adjective","음식이 맛있어요.","The food is delicious."],
["맛없다","madeopda","to taste bad / not be tasty","Adjective","이 음식은 맛없어요.","This food doesn't taste good."],
["비싸다","bissada","to be expensive","Adjective","너무 비싸요.","It's too expensive."],
["싸다","ssada","to be cheap","Adjective","이것은 싸요.","This is cheap."],
["깨끗하다","kkaekkeuthada","to be clean","Adjective","방이 깨끗해요.","The room is clean."],
["더럽다","deoreopda","to be dirty","Adjective","신발이 더러워요.","The shoes are dirty."],
["조용하다","joyonghada","to be quiet","Adjective","도서관은 조용해요.","The library is quiet."],
["시끄럽다","sikkeureopda","to be noisy","Adjective","밖이 시끄러워요.","It's noisy outside."],
["바쁘다","bappeuda","to be busy","Adjective","오늘 바빠요.","I'm busy today."],
["재미있다","jaemiitda","to be fun / interesting","Adjective","이 영화는 재미있어요.","This movie is interesting."],
["지루하다","jiruhada","to be boring","Adjective","수업이 지루해요.","The class is boring."],
["길다","gilda","to be long","Adjective","머리가 길어요.","The hair is long."],
["짧다","jjalda","to be short","Adjective","치마가 짧아요.","The skirt is short."],
["무겁다","mugeopda","to be heavy","Adjective","가방이 무거워요.","The bag is heavy."],
["가볍다","gabyeopda","to be light (weight)","Adjective","이 가방은 가벼워요.","This bag is light."]
];
const CORE_ROWS = CORE_WORDS.map(([ko,roman,en,category,example,exampleEn],i)=>({slug:"core-"+(i+1),korean_term:ko,romanization:roman,english_term:en,context_description:category+" · Everyday essential",example_sentence_korean:example,example_sentence_english:exampleEn,difficulty:"Beginner",category}));
const $ = id => document.getElementById(id);
const getSet = key => new Set(JSON.parse(localStorage.getItem(key) || "[]"));
const saveSet = (key,set) => localStorage.setItem(key,JSON.stringify([...set]));
let learned = getSet("kd-learned"), saved = getSet("kd-saved");
function normalizeLevel(s="") { const v=s.toLowerCase(); if(v.includes("begin")) return "beginner"; if(v.includes("inter")) return "intermediate"; return "advanced"; }
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore("data");r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function readCache(){try{const db=await openDB();return await new Promise(resolve=>{const r=db.transaction("data").objectStore("data").get("words");r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null);});}catch{return null;}}
async function writeCache(data){try{const db=await openDB();await new Promise(resolve=>{const tx=db.transaction("data","readwrite");tx.objectStore("data").put(data,"words");tx.oncomplete=resolve;tx.onerror=resolve;});}catch{}}
function mapRows(rows){const seen=new Set(),out=[];for(const x of rows){const ko=(x.korean_term||"").trim();if(!ko||seen.has(ko))continue;seen.add(ko);out.push({id:x.slug||ko,ko,roman:x.romanization||"",en:x.english_term||"",tag:"",context:x.context_description||"",example:x.example_sentence_korean||"",exampleEn:x.example_sentence_english||"",level:normalizeLevel(x.difficulty),category:x.category||"General"});if(out.length===TARGET_COUNT)break;}return out;}
function mergeCore(remoteRows){const core=mapRows(CORE_ROWS);const coreTerms=new Set(core.map(w=>w.ko));return [...core,...mapRows(remoteRows).filter(w=>!coreTerms.has(w.ko))].slice(0,TARGET_COUNT);}
async function loadWords(force=false){
  if(!force){const cache=await readCache();if(cache&&cache.length>=CORE_ROWS.length){words=cache;renderAll();return;}}
  // Show the curated beginner essentials immediately; they do not depend on an external server.
  words=mapRows(CORE_ROWS);renderAll();
  $("dailyWord").textContent="Loading more vocabulary…";
  $("listInfo").textContent=`${words.length} essential beginner words ready. Loading the larger collection…`;
  try{const res=await fetch(DATA_URL,{cache:force?"reload":"default"});if(!res.ok)throw new Error("Dataset download failed ("+res.status+")");const raw=await res.text();const rows=raw.split(/\r?\n/).filter(Boolean).map(line=>JSON.parse(line));const mapped=mergeCore(rows);if(mapped.length<=CORE_ROWS.length)throw new Error("The online dataset did not provide additional vocabulary.");words=mapped;await writeCache(words);renderAll();}
  catch(err){await writeCache(words);renderAll();$("listInfo").textContent=`Showing ${words.length} curated beginner essentials. More vocabulary could not be downloaded: ${err.message}`;}
}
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