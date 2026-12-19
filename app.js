const DATA_URL = "https://huggingface.co/datasets/jaylee8864/korean-vocabulary-5000/resolve/main/words.en.jsonl";
const TARGET_COUNT = 4500;
const DB_NAME = "korean-daily-eps-topik-v3";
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
const CATEGORIES = [
  "The Verbs and Adjectives", "Taste", "Season", "Date/Time", "Weather", "Nature",
  "Numbers Sino/Native", "Family", "Color", "Pronoun", "Things", "Electric Appliances",
  "Occupation", "Place", "Parts of the body", "Direction", "Animal", "Vegetable", "Fruits",
  "Food", "Drinks", "Religion", "School", "Personal", "Transportation", "Sport/Hobby",
  "Demonstrative", "Country", "Language", "Nationality", "Adverbs/Adverbials", "And More Vocabulary"
];
// Extra high-frequency EPS-TOPIK words, grouped by your requested study topics.
// Format: Korean, romanization, English, category, Korean example, English example.
const EXTRA_WORDS = [
["가족","gajok","family","Family","가족이 몇 명이에요?","How many people are in your family?"],
["아버지","abeoji","father","Family","아버지는 회사원이에요.","My father is an office worker."],
["어머니","eomeoni","mother","Family","어머니는 요리해요.","My mother cooks."],
["형","hyeong","older brother (used by a male)","Family","형은 한국에 있어요.","My older brother is in Korea."],
["누나","nuna","older sister (used by a male)","Family","누나가 학교에 가요.","My older sister goes to school."],
["동생","dongsaeng","younger sibling","Family","동생은 학생이에요.","My younger sibling is a student."],
["남편","nampyeon","husband","Family","남편은 일해요.","The husband works."],
["아내","anae","wife","Family","아내와 시장에 가요.","I go to the market with my wife."],
["오늘","oneul","today","Date/Time","오늘은 월요일이에요.","Today is Monday."],
["내일","naeil","tomorrow","Date/Time","내일 만나요.","See you tomorrow."],
["어제","eoje","yesterday","Date/Time","어제는 쉬었어요.","I rested yesterday."],
["아침","achim","morning / breakfast","Date/Time","아침에 일어나요.","I get up in the morning."],
["점심","jeomsim","noon / lunch","Date/Time","점심을 먹어요.","I eat lunch."],
["저녁","jeonyeok","evening / dinner","Date/Time","저녁에 운동해요.","I exercise in the evening."],
["시간","sigan","time / hour","Date/Time","시간이 있어요?","Do you have time?"],
["분","bun","minute","Date/Time","십 분 기다리세요.","Please wait ten minutes."],
["봄","bom","spring","Season","봄에는 꽃이 피어요.","Flowers bloom in spring."],
["여름","yeoreum","summer","Season","여름은 더워요.","Summer is hot."],
["가을","gaeul","autumn / fall","Season","가을에는 날씨가 좋아요.","The weather is nice in autumn."],
["겨울","gyeoul","winter","Season","겨울에는 눈이 와요.","It snows in winter."],
["비","bi","rain","Weather","비가 와요.","It is raining."],
["눈","nun","snow","Weather","눈이 많이 와요.","It snows a lot."],
["바람","baram","wind","Weather","바람이 불어요.","The wind is blowing."],
["맑다","maktta","to be clear / sunny","Weather","오늘은 하늘이 맑아요.","The sky is clear today."],
["흐리다","heurida","to be cloudy","Weather","날씨가 흐려요.","The weather is cloudy."],
["산","san","mountain","Nature","산에 나무가 많아요.","There are many trees on the mountain."],
["강","gang","river","Nature","강에서 낚시해요.","I fish in the river."],
["바다","bada","sea","Nature","바다가 깨끗해요.","The sea is clean."],
["나무","namu","tree","Nature","나무가 커요.","The tree is big."],
["꽃","kkot","flower","Nature","꽃이 예뻐요.","The flower is pretty."],
["머리","meori","head / hair","Parts of the body","머리가 아파요.","My head hurts."],
["얼굴","eolgul","face","Parts of the body","얼굴을 씻어요.","I wash my face."],
["눈","nun","eye","Parts of the body","눈이 아파요.","My eye hurts."],
["코","ko","nose","Parts of the body","코가 작아요.","The nose is small."],
["입","ip","mouth","Parts of the body","입을 여세요.","Please open your mouth."],
["손","son","hand","Parts of the body","손을 씻어요.","I wash my hands."],
["발","bal","foot","Parts of the body","발이 아파요.","My foot hurts."],
["빨간색","ppalgansaek","red","Color","빨간색 사과예요.","It is a red apple."],
["파란색","paransaek","blue","Color","파란색 하늘이에요.","The sky is blue."],
["노란색","noransaek","yellow","Color","노란색 꽃이에요.","It is a yellow flower."],
["검은색","geomeunsaek","black","Color","검은색 신발이에요.","They are black shoes."],
["하얀색","hayansaek","white","Color","하얀색 셔츠예요.","It is a white shirt."],
["나","na","I / me (casual)","Pronoun","나는 학생이에요.","I am a student."],
["저","jeo","I / me (polite)","Pronoun","저는 필리핀 사람이에요.","I am Filipino."],
["우리","uri","we / our","Pronoun","우리 집은 커요.","Our house is big."],
["이것","igeot","this thing","Demonstrative","이것은 제 가방이에요.","This is my bag."],
["그것","geugeot","that thing (near listener)","Demonstrative","그것은 무엇이에요?","What is that?"],
["저것","jeogeot","that thing over there","Demonstrative","저것은 자동차예요.","That over there is a car."],
["여기","yeogi","here","Direction","여기에 앉으세요.","Please sit here."],
["거기","geogi","there","Direction","거기에서 기다리세요.","Please wait there."],
["왼쪽","oenjjok","left","Direction","왼쪽으로 가세요.","Go left."],
["오른쪽","oreunjjok","right","Direction","오른쪽에 있어요.","It is on the right."],
["앞","ap","front / in front","Direction","은행 앞에 있어요.","It is in front of the bank."],
["뒤","dwi","back / behind","Direction","집 뒤에 있어요.","It is behind the house."],
["개","gae","dog","Animal","개가 짖어요.","The dog barks."],
["고양이","goyangi","cat","Animal","고양이가 자요.","The cat is sleeping."],
["소","so","cow","Animal","소가 풀을 먹어요.","The cow eats grass."],
["돼지","dwaeji","pig","Animal","돼지가 커요.","The pig is big."],
["닭","dak","chicken","Animal","닭이 있어요.","There is a chicken."],
["배추","baechu","Chinese cabbage","Vegetable","배추를 씻어요.","I wash the cabbage."],
["무","mu","radish","Vegetable","무를 사요.","I buy radish."],
["감자","gamja","potato","Vegetable","감자를 먹어요.","I eat potatoes."],
["당근","danggeun","carrot","Vegetable","당근을 잘라요.","I cut a carrot."],
["사과","sagwa","apple","Fruits","사과를 먹어요.","I eat an apple."],
["바나나","banana","banana","Fruits","바나나를 사요.","I buy bananas."],
["포도","podo","grape","Fruits","포도가 달아요.","Grapes are sweet."],
["수박","subak","watermelon","Fruits","수박이 커요.","The watermelon is big."],
["밥","bap","cooked rice / meal","Food","밥을 먹어요.","I eat a meal."],
["김치","gimchi","kimchi","Food","김치가 매워요.","Kimchi is spicy."],
["고기","gogi","meat","Food","고기를 구워요.","I grill meat."],
["빵","ppang","bread","Food","빵을 사요.","I buy bread."],
["국","guk","soup","Food","국이 뜨거워요.","The soup is hot."],
["물","mul","water","Drinks","물을 마셔요.","I drink water."],
["우유","uyu","milk","Drinks","우유를 마셔요.","I drink milk."],
["커피","keopi","coffee","Drinks","커피 한 잔 주세요.","One cup of coffee, please."],
["차","cha","tea","Drinks","차를 마셔요.","I drink tea."],
["전기","jeongi","electricity","Electric Appliances","전기를 아껴 써요.","I save electricity."],
["냉장고","naengjanggo","refrigerator","Electric Appliances","냉장고에 우유가 있어요.","There is milk in the refrigerator."],
["세탁기","setakgi","washing machine","Electric Appliances","세탁기를 사용해요.","I use the washing machine."],
["텔레비전","tellebijeon","television","Electric Appliances","텔레비전을 봐요.","I watch television."],
["전화기","jeonhwagi","telephone","Electric Appliances","전화기가 고장 났어요.","The telephone is broken."],
["의사","uisa","doctor","Occupation","의사는 병원에서 일해요.","The doctor works at a hospital."],
["간호사","ganhosa","nurse","Occupation","간호사가 환자를 도와요.","The nurse helps the patient."],
["경찰관","gyeongchalgwan","police officer","Occupation","경찰관에게 물어보세요.","Please ask the police officer."],
["회사원","hoesawon","office worker","Occupation","저는 회사원이에요.","I am an office worker."],
["농부","nongbu","farmer","Occupation","농부가 일해요.","The farmer works."],
["학교","hakgyo","school","School","학교에 가요.","I go to school."],
["교실","gyosil","classroom","School","교실에서 공부해요.","I study in the classroom."],
["선생님","seonsaengnim","teacher","School","선생님이 설명해요.","The teacher explains."],
["학생","haksaeng","student","School","학생들이 공부해요.","The students study."],
["책","chaek","book","School","책을 읽어요.","I read a book."],
["집","jip","house / home","Place","집에 있어요.","I am at home."],
["시장","sijang","market","Place","시장에서 과일을 사요.","I buy fruit at the market."],
["병원","byeongwon","hospital","Place","병원에 가요.","I go to the hospital."],
["은행","eunhaeng","bank","Place","은행에서 돈을 찾아요.","I withdraw money at the bank."],
["공장","gongjang","factory","Place","공장에서 일해요.","I work at a factory."],
["버스","beoseu","bus","Transportation","버스를 타요.","I take the bus."],
["지하철","jihacheol","subway","Transportation","지하철을 타요.","I take the subway."],
["기차","gicha","train","Transportation","기차가 빨라요.","The train is fast."],
["택시","taeksi","taxi","Transportation","택시를 타세요.","Please take a taxi."],
["자전거","jajeongeo","bicycle","Transportation","자전거를 타요.","I ride a bicycle."],
["축구","chukgu","soccer","Sport/Hobby","주말에 축구를 해요.","I play soccer on weekends."],
["야구","yagu","baseball","Sport/Hobby","야구를 좋아해요.","I like baseball."],
["수영","suyeong","swimming","Sport/Hobby","수영을 배워요.","I learn swimming."],
["운동","undong","exercise / sports","Sport/Hobby","매일 운동해요.","I exercise every day."],
["필리핀","pillipin","the Philippines","Country","필리핀에서 왔어요.","I came from the Philippines."],
["한국","hanguk","Korea","Country","한국에서 일하고 싶어요.","I want to work in Korea."],
["한국어","hangugeo","Korean language","Language","한국어를 공부해요.","I study Korean."],
["영어","yeongeo","English language","Language","영어를 할 수 있어요.","I can speak English."],
["필리핀 사람","pillipin saram","Filipino person","Nationality","저는 필리핀 사람이에요.","I am Filipino."],
["한국 사람","hanguk saram","Korean person","Nationality","그분은 한국 사람이에요.","That person is Korean."],
["하나","hana","one (native Korean)","Numbers Sino/Native","사과 하나 주세요.","One apple, please."],
["둘","dul","two (native Korean)","Numbers Sino/Native","사과 두 개 주세요.","Please give me two apples."],
["일","il","one (Sino-Korean)","Numbers Sino/Native","일 층에 있어요.","It is on the first floor."],
["이","i","two (Sino-Korean)","Numbers Sino/Native","이 번 버스예요.","It is bus number two."],
["첫째","cheotjjae","first","Numbers Sino/Native","첫째 날이에요.","It is the first day."],
["맛","mat","taste / flavor","Taste","이 음식은 맛이 좋아요.","This food tastes good."],
["맵다","maepda","to be spicy","Taste","김치가 매워요.","Kimchi is spicy."],
["달다","dalda","to be sweet","Taste","수박이 달아요.","The watermelon is sweet."],
["시다","sida","to be sour","Taste","레몬은 셔요.","Lemons are sour."],
["쓰다","sseuda","to be bitter","Taste","약이 써요.","The medicine is bitter."],
["종교","jonggyo","religion","Religion","종교가 무엇이에요?","What is your religion?"],
["기도하다","gido-hada","to pray","Religion","기도해요.","I pray."],
["개인","gaein","personal / individual","Personal","개인 물건을 정리하세요.","Please organize personal belongings."],
["가방","gabang","bag","Things","가방을 가져오세요.","Please bring your bag."],
["문","mun","door","Things","문을 닫으세요.","Please close the door."],
["창문","changmun","window","Things","창문을 여세요.","Please open the window."],
["의자","uija","chair","Things","의자에 앉으세요.","Please sit on the chair."],
["책상","chaeksang","desk","Things","책상 위에 놓으세요.","Please put it on the desk."],
["옷","ot","clothes","Things","작업복을 입으세요.","Please wear work clothes."],
["신발","sinbal","shoes","Things","신발을 벗으세요.","Please take off your shoes."],
["열쇠","yeolsoe","key","Things","열쇠를 찾고 있어요.","I am looking for the key."],
["이름","ireum","name","Personal","이름을 쓰세요.","Please write your name."],
["주소","juso","address","Personal","주소를 알려 주세요.","Please tell me your address."],
["자주","jaju","often","Adverbs/Adverbials","저는 자주 운동해요.","I exercise often."],
["가끔","gakkeum","sometimes","Adverbs/Adverbials","가끔 영화를 봐요.","I sometimes watch movies."],
["빨리","ppalli","quickly","Adverbs/Adverbials","빨리 오세요.","Please come quickly."],
["천천히","cheoncheonhi","slowly","Adverbs/Adverbials","천천히 말해 주세요.","Please speak slowly."],
["항상","hangsang","always","Adverbs/Adverbials","항상 안전모를 써요.","I always wear a safety helmet."],
["아주","aju","very","Adverbs/Adverbials","아주 좋아요.","It is very good."],
["그리고","geurigo","and / and then","Adverbs/Adverbials","밥을 먹고 그리고 일해요.","I eat and then work."],
["하지만","hajiman","but / however","Adverbs/Adverbials","작지만 편해요.","It is small but comfortable."]
];
const CORE_ROWS = [
  ...CORE_WORDS.map(([ko,roman,en,kind,example,exampleEn],i)=>({slug:"core-"+(i+1),korean_term:ko,romanization:roman,english_term:en,context_description:kind+" · EPS-TOPIK essential",example_sentence_korean:example,example_sentence_english:exampleEn,difficulty:"Beginner",category:"The Verbs and Adjectives"})),
  ...EXTRA_WORDS.map(([ko,roman,en,category,example,exampleEn],i)=>({slug:"eps-"+(i+1),korean_term:ko,romanization:roman,english_term:en,context_description:category+" · EPS-TOPIK essential",example_sentence_korean:example,example_sentence_english:exampleEn,difficulty:"Beginner",category}))
];
const $ = id => document.getElementById(id);
const getSet = key => new Set(JSON.parse(localStorage.getItem(key) || "[]"));
const saveSet = (key,set) => localStorage.setItem(key,JSON.stringify([...set]));
let learned = getSet("kd-learned"), saved = getSet("kd-saved");
function normalizeLevel(s="") { const v=s.toLowerCase(); if(v.includes("begin")) return "beginner"; if(v.includes("inter")) return "intermediate"; return "advanced"; }
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore("data");r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function readCache(){try{const db=await openDB();return await new Promise(resolve=>{const r=db.transaction("data").objectStore("data").get("words");r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null);});}catch{return null;}}
async function writeCache(data){try{const db=await openDB();await new Promise(resolve=>{const tx=db.transaction("data","readwrite");tx.objectStore("data").put(data,"words");tx.oncomplete=resolve;tx.onerror=resolve;});}catch{}}
function categorizeEntry(x){
  const en=String(x.english_term||"").toLowerCase(), src=String(x.category||"").toLowerCase(), ctx=String(x.context_description||"").toLowerCase();
  const rules=[
    ["Things",/\b(bag|door|window|chair|desk|clothes|shoes|key|tool|object|thing|box|table|cup|bottle|umbrella|clock|watch)\b/],
    ["Numbers Sino/Native",/\b(one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand|number|first|second|third)\b/],
    ["Date/Time",/\b(today|tomorrow|yesterday|morning|afternoon|evening|night|time|hour|minute|second|week|month|year|date|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/],
    ["Season",/\b(spring|summer|autumn|fall|winter|season)\b/],
    ["Weather",/\b(weather|rain|snow|wind|cloud|sunny|clear|hot|cold|humid|temperature)\b/],
    ["Parts of the body",/\b(body|head|face|hair|eye|ear|nose|mouth|tooth|teeth|neck|shoulder|arm|hand|finger|leg|foot|feet|stomach|back)\b/],
    ["Family",/\b(family|father|mother|parent|brother|sister|son|daughter|husband|wife|grandmother|grandfather|uncle|aunt|child|children)\b/],
    ["Color",/\b(color|colour|red|blue|yellow|green|black|white|brown|pink|purple|gray|grey)\b/],
    ["Animal",/\b(animal|dog|cat|cow|pig|chicken|duck|horse|sheep|goat|bird|fish|rabbit|mouse)\b/],
    ["Vegetable",/\b(vegetable|cabbage|radish|potato|carrot|onion|garlic|cucumber|lettuce|pumpkin|pepper|spinach)\b/],
    ["Fruits",/\b(fruit|apple|banana|grape|watermelon|orange|strawberry|pear|peach|mango|melon|lemon)\b/],
    ["Drinks",/\b(water|milk|coffee|tea|juice|drink|beverage|soda)\b/],
    ["Food",/\b(food|rice|meal|bread|meat|fish|soup|noodle|egg|kimchi|cheese|snack|lunch|dinner|breakfast)\b/],
    ["Taste",/\b(taste|flavor|flavour|sweet|sour|bitter|spicy|salty|delicious|tasty)\b/],
    ["Electric Appliances",/\b(electric|appliance|refrigerator|fridge|washing machine|television|tv|telephone|phone|microwave|vacuum|fan|heater|air conditioner)\b/],
    ["Transportation",/\b(bus|subway|train|taxi|car|truck|bicycle|bike|motorcycle|airplane|plane|ship|transport|vehicle|traffic)\b/],
    ["Occupation",/\b(job|work|worker|occupation|doctor|nurse|police|farmer|factory worker|office worker|driver|cook|engineer|construction|manager|soldier)\b/],
    ["School",/\b(school|student|teacher|class|classroom|book|notebook|pencil|pen|lesson|study|exam|test|homework)\b/],
    ["Sport/Hobby",/\b(sport|hobby|soccer|football|baseball|basketball|volleyball|swimming|exercise|game|music|sing|dance|draw|painting)\b/],
    ["Country",/\b(country|korea|philippines|china|japan|vietnam|thailand|nepal|mongolia|indonesia|cambodia|bangladesh|sri lanka|pakistan)\b/],
    ["Language",/\b(language|korean|english|filipino|tagalog|japanese|chinese|vietnamese|thai|nepali)\b/],
    ["Nationality",/\b(korean person|filipino person|japanese person|chinese person|nationality)\b/],
    ["Religion",/\b(religion|pray|prayer|church|mosque|temple|buddhist|christian|muslim)\b/],
    ["Demonstrative",/\b(this|that|these|those)\b/],
    ["Pronoun",/\b(i|me|we|us|you|he|him|she|her|they|them|my|our|your|his|their|pronoun)\b/],
    ["Direction",/\b(left|right|front|behind|back|up|down|here|there|inside|outside|north|south|east|west|direction|near|far)\b/],
    ["Adverbs/Adverbials",/\b(always|often|sometimes|never|quickly|slowly|usually|very|too|together|again|already|still|first|later|immediately)\b/],
    ["Place",/\b(place|home|house|market|hospital|bank|factory|restaurant|store|shop|office|post office|airport|station|park|library|room|toilet|bathroom)\b/],
    ["Personal",/\b(name|age|address|phone number|birthday|personal|national id|passport|gender)\b/]
  ];
  for(const [name,re] of rules) if(re.test(en)) return name;
  if(/verb|adjective/.test(src+" "+ctx)) return "The Verbs and Adjectives";
  if(/verb|adjective/.test(en)) return "The Verbs and Adjectives";
  if(/taste|flavor|flavour/.test(src)) return "Taste";
  if(/food|drink|fruit|vegetable|animal|family|weather|nature|transport|school|occupation|place|color|colour|number|time|season|body/.test(src)) {
    const key=src.match(/food|drink|fruit|vegetable|animal|family|weather|nature|transport|school|occupation|place|color|colour|number|time|season|body/)[0];
    const aliases={drink:"Drinks",fruit:"Fruits",vegetable:"Vegetable",animal:"Animal",family:"Family",weather:"Weather",nature:"Nature",transport:"Transportation",school:"School",occupation:"Occupation",place:"Place",color:"Color",colour:"Color",number:"Numbers Sino/Native",time:"Date/Time",season:"Season",body:"Parts of the body",food:"Food"}; return aliases[key];
  }
  return "And More Vocabulary";
}
function mapRows(rows){const seen=new Set(),out=[];for(const x of rows){const ko=(x.korean_term||"").trim();const meaning=String(x.english_term||"").trim().toLowerCase();const dedupeKey=ko+"|"+meaning;if(!ko||seen.has(dedupeKey))continue;seen.add(dedupeKey);out.push({id:x.slug||ko+"-"+meaning,ko,roman:x.romanization||"",en:x.english_term||"",tag:"",context:x.context_description||"",example:x.example_sentence_korean||"",exampleEn:x.example_sentence_english||"",level:normalizeLevel(x.difficulty),category:CATEGORIES.includes(x.category)?x.category:categorizeEntry(x)});if(out.length===TARGET_COUNT)break;}return out;}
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
function renderAll(){daily();renderStats();renderLibrary();renderSaved();const selected=$("category").value;$("category").innerHTML='<option value="all">All categories</option>'+CATEGORIES.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)} · ${words.filter(w=>w.category===c).length}</option>`).join("");$("category").value=CATEGORIES.includes(selected)?selected:"all";}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function startQuiz(){if(words.length<5)return;quizItems=[...words].sort(()=>Math.random()-.5).slice(0,5);quizIndex=0;quizScore=0;showQuestion();}
function showQuestion(){const w=quizItems[quizIndex];$("quizProgress").textContent=`Question ${quizIndex+1} of 5 · Score ${quizScore}`;$("quizQuestion").textContent=w.ko;$("quizFeedback").textContent="";$("nextQuestion").classList.add("hidden");const options=[w,...words.filter(x=>x.id!==w.id).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);const root=$("quizOptions");root.replaceChildren();options.forEach(o=>{const b=document.createElement("button");b.textContent=o.en;b.onclick=()=>{root.querySelectorAll("button").forEach(btn=>btn.disabled=true);if(o.id===w.id){quizScore++;b.classList.add("correct");$("quizFeedback").textContent="Correct! 잘했어요!";}else{b.classList.add("wrong");$("quizFeedback").textContent="Correct answer: "+w.en;}$("quizProgress").textContent=`Question ${quizIndex+1} of 5 · Score ${quizScore}`;$("nextQuestion").textContent=quizIndex===4?"Finish quiz":"Next question";$("nextQuestion").classList.remove("hidden");};root.append(b);});}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));["library","quiz","saved"].forEach(id=>$(id).classList.toggle("hidden",id!==b.dataset.tab));if(b.dataset.tab==="quiz")startQuiz();});
$("search").oninput=()=>{visibleCount=40;renderLibrary();};$("level").onchange=()=>{visibleCount=40;renderLibrary();};$("category").onchange=()=>{visibleCount=40;renderLibrary();};$("loadMore").onclick=()=>{visibleCount+=40;renderLibrary();};$("speakDaily").onclick=()=>speak($("dailyWord").textContent);$("refreshData").onclick=()=>loadWords(true);$("nextQuestion").onclick=()=>{if(quizIndex===4){$("quizQuestion").textContent=`You scored ${quizScore} out of 5!`; $("quizOptions").replaceChildren();$("quizFeedback").textContent="Keep practicing a little every day."; $("nextQuestion").classList.add("hidden");}else{quizIndex++;showQuestion();}};
if("serviceWorker"in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("service-worker.js").catch(()=>{});
loadWords();