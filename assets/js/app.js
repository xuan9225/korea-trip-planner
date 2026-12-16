"use strict";
/* 韓國漫遊 Korea Trip Planner — 景點資料與行程規劃器
   照片：Wikimedia Commons 自由授權真實照片（遠端 URL），授權詳見 CREDITS.md */
const DEFAULT_SPOTS = [
 {id:"gyeongbokgung",name:"景福宮",ko:"경복궁",region:"首爾",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg/1280px-Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg",hours:2.5,cost:3000,costLabel:"門票約 ₩3,000",transport:"地鐵3號線景福宮站5號出口",season:"春秋最佳",hot:true,desc:"朝鮮王朝的正宮，勤政殿與慶會樓氣勢恢宏。穿韓服入場免費，記得看光化門守門將換崗儀式。"},
 {id:"bukchon",name:"北村韓屋村",ko:"북촌한옥마을",region:"首爾",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Bukchon-ro_11-gil_street_with_hanok_houses_at_blue_hour_in_Bukchon_Hanok_Village_Seoul.jpg/1280px-Bukchon-ro_11-gil_street_with_hanok_houses_at_blue_hour_in_Bukchon_Hanok_Village_Seoul.jpg",hours:1.5,cost:0,costLabel:"免費參觀",transport:"地鐵3號線安國站2號出口步行",season:"四季皆宜",hot:true,desc:"六百多年歷史的韓屋聚落，巷弄間可遠眺首爾塔。居民區請輕聲慢行，清晨與傍晚光線最美。"},
 {id:"myeongdong",name:"明洞",ko:"명동",region:"首爾",theme:"購物美食",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Myeongdong_at_night.jpg/1280px-Myeongdong_at_night.jpg",hours:3,cost:0,costLabel:"免費逛街（購物另計）",transport:"地鐵4號線明洞站6號出口",season:"四季皆宜",hot:true,desc:"首爾最熱鬧的購物商圈，美妝、服飾與街頭小吃一次滿足，夜晚霓虹與人潮最有韓國味。"},
 {id:"namsan-tower",name:"南山首爾塔",ko:"N서울타워",region:"首爾",theme:"城市夜景",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Namsan_Tower_sunset%2C_Seoul.jpg/1280px-Namsan_Tower_sunset%2C_Seoul.jpg",hours:2,cost:21000,costLabel:"展望台約 ₩21,000",transport:"南山纜車或循環巴士",season:"秋冬夜景最佳",hot:true,desc:"首爾地標與夜景第一排，登塔俯瞰整座城市燈海，情侶鎖牆也是經典打卡點。"},
 {id:"hongdae",name:"弘大商圈",ko:"홍대",region:"首爾",theme:"購物美食",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Hongdae_Party_District_at_Night%2C_Seoul.jpg/1280px-Hongdae_Party_District_at_Night%2C_Seoul.jpg",hours:3,cost:0,costLabel:"免費逛街（餐飲另計）",transport:"地鐵2號線弘大入口站9號出口",season:"四季皆宜",hot:false,desc:"年輕人與街頭藝人的舞台，獨立小店、咖啡廳與夜生活集中地，週末街頭表演最熱鬧。"},
 {id:"insadong",name:"仁寺洞",ko:"인사동",region:"首爾",theme:"文化藝術",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Seoul%2C_Jongno_District%2C_Insa-dong%2C_Insadong-gil.jpg/1280px-Seoul%2C_Jongno_District%2C_Insa-dong%2C_Insadong-gil.jpg",hours:2,cost:0,costLabel:"免費參觀",transport:"地鐵3號線安國站6號出口",season:"春秋最佳",hot:false,desc:"傳統工藝與畫廊聚集的老街，買韓紙、陶器與紀念品的好地方，巷弄裡藏著許多茶館。"},
 {id:"dongdaemun",name:"東大門設計廣場 DDP",ko:"동대문디자인플라자",region:"首爾",theme:"文化藝術",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Dongdaemun_Design_Plaza_at_night%2C_Seoul%2C_Korea.jpg/1280px-Dongdaemun_Design_Plaza_at_night%2C_Seoul%2C_Korea.jpg",hours:1.5,cost:0,costLabel:"戶外免費（展覽另計）",transport:"地鐵2/4/5號線東大門歷史文化公園站",season:"四季皆宜",hot:false,desc:"札哈哈蒂設計的流線型建築，夜晚 LED 玫瑰花海與展覽市集，是首爾最未來感的一角。"},
 {id:"haeundae",name:"海雲台海水浴場",ko:"해운대해수욕장",region:"釜山",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Haeundae_Beach_in_Busan.jpg/1280px-Haeundae_Beach_in_Busan.jpg",hours:3,cost:0,costLabel:"免費（陽傘租借另計）",transport:"地鐵2號線海雲台站3號出口",season:"夏季玩水、春秋散步",hot:true,desc:"釜山最具代表性的海灘，弧形海岸線配上高樓天際線，清晨日出與夜晚海景都迷人。"},
 {id:"gamcheon",name:"甘川洞文化村",ko:"감천문화마을",region:"釜山",theme:"文化藝術",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Gamcheon_Culture_Village.jpg/1280px-Gamcheon_Culture_Village.jpg",hours:2.5,cost:2000,costLabel:"地圖約 ₩2,000",transport:"地鐵1號線土城站轉乘公車",season:"春秋最佳",hot:true,desc:"彩色房子層層堆疊的山城村落，被稱為釜山的馬丘比丘，小王子雕像與巷弄壁畫必拍。"},
 {id:"bulguksa",name:"佛國寺",ko:"불국사",region:"慶州",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Bulguksa_temple_entrance_gate_stairs_flower_bed_and_blue_sky_in_Gyeongju_South_Korea.jpg/1280px-Bulguksa_temple_entrance_gate_stairs_flower_bed_and_blue_sky_in_Gyeongju_South_Korea.jpg",hours:2,cost:0,costLabel:"免費參觀為主",transport:"慶州站搭公車約40分鐘",season:"春秋最佳",hot:false,desc:"新羅千年古剎，世界文化遺產，青雲橋與多寶塔是韓國國寶級景觀，櫻花與楓葉季最美。"},
 {id:"seongsan",name:"城山日出峰",ko:"성산일출봉",region:"濟州",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Seongsan_Ilchulbong_from_the_air.jpg/1280px-Seongsan_Ilchulbong_from_the_air.jpg",hours:2,cost:5000,costLabel:"門票約 ₩5,000",transport:"濟州市外巴士或自駕約1小時",season:"四季皆宜，清晨最佳",hot:true,desc:"十萬年前海底火山噴發形成的火山口，登頂俯瞰濟州東岸，是韓國看日出的代表名所。"},
 {id:"jeonju-hanok",name:"全州韓屋村",ko:"전주한옥마을",region:"全州",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/20240727_Jeonju_Hanok_Village_001.jpg/1280px-20240727_Jeonju_Hanok_Village_001.jpg",hours:4,cost:0,costLabel:"免費參觀（體驗另計）",transport:"全州站搭公車或計程車約15分鐘",season:"春秋最佳",hot:false,desc:"七百多棟韓屋的完整聚落，穿韓服逛老街、吃全州拌飯，適合安排一晚韓屋住宿體驗。"},
 {id:"suwon-hwaseong",name:"水原華城",ko:"수원화성",region:"水原",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Hwaseong_Fortress_01.jpg/1280px-Hwaseong_Fortress_01.jpg",hours:3,cost:1000,costLabel:"門票約 ₩1,000",transport:"首爾搭地鐵1號線至水原站轉公車",season:"春秋最佳",hot:false,desc:"正祖大王建造的世界遺產城郭，沿著城牆散步一圈，長安門與華虹門夜景尤其動人，首爾近郊一日遊首選。"},
 {id:"songdo",name:"松島中央公園",ko:"송도센트럴파크",region:"仁川",theme:"城市夜景",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Songdo_Convensia_and_Central_Park_View.jpg/1280px-Songdo_Convensia_and_Central_Park_View.jpg",hours:2,cost:0,costLabel:"免費（遊船另計）",transport:"仁川地鐵1號線中央公園站",season:"春夏秋最佳",hot:false,desc:"未來城市松島的綠色心臟，人工水道與摩天大樓倒影相映，離仁川機場近，適合轉機或首末日安排。"}
];
const ROUTES = [
 {id:"route3",days:3,title:"首爾經典 3 天",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg/1280px-Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg",desc:"第一次去韓國的精華版：古宮、老街、夜景與購物一次到位，住明洞或弘大最方便。",
  plan:[["gyeongbokgung","bukchon","insadong"],["myeongdong","dongdaemun","namsan-tower"],["hongdae"]]},
 {id:"route5",days:5,title:"首爾＋釜山 5 天",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Haeundae_Beach_in_Busan.jpg/1280px-Haeundae_Beach_in_Busan.jpg",desc:"KTX 南下釜山看海，城市與海岸雙享受，是台灣旅客回訪率最高的組合。",
  plan:[["gyeongbokgung","bukchon","myeongdong"],["insadong","dongdaemun","namsan-tower"],["hongdae"],["haeundae","gamcheon"],["songdo"]]},
 {id:"route7",days:7,title:"韓國全覽 7 天",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Seongsan_Ilchulbong_from_the_air.jpg/1280px-Seongsan_Ilchulbong_from_the_air.jpg",desc:"首爾、慶州千年古都再飛濟州火山島，歷史、城市與自然一次集滿，適合長假深度遊。",
  plan:[["gyeongbokgung","bukchon","insadong"],["myeongdong","namsan-tower"],["suwon-hwaseong","hongdae"],["bulguksa"],["haeundae","gamcheon"],["jeonju-hanok"],["seongsan"]]}
];
/* ---------- 分析欄位擴充（編輯概估，僅供參考） ----------
pop 熱門度 0-100｜months 適合月份｜env 室內/戶外/混合｜groups 適合族群｜transit 交通便利度 1-5 */
const EXTRA = {
"gyeongbokgung":{pop:98,months:[3,4,5,9,10,11],env:"戶外",groups:["親子","長輩","情侶"],transit:5},
"bukchon":{pop:90,months:[3,4,5,6,9,10,11],env:"戶外",groups:["情侶","背包客","長輩"],transit:4},
"myeongdong":{pop:96,months:[1,2,3,4,5,6,7,8,9,10,11,12],env:"混合",groups:["情侶","背包客","親子"],transit:5},
"namsan-tower":{pop:94,months:[4,5,9,10,11,12],env:"混合",groups:["情侶","親子"],transit:3},
"hongdae":{pop:88,months:[1,2,3,4,5,6,7,8,9,10,11,12],env:"混合",groups:["背包客","情侶"],transit:5},
"insadong":{pop:82,months:[3,4,5,9,10,11],env:"混合",groups:["長輩","親子","背包客"],transit:5},
"dongdaemun":{pop:80,months:[1,2,3,4,5,6,7,8,9,10,11,12],env:"混合",groups:["背包客","情侶"],transit:5},
"haeundae":{pop:95,months:[5,6,7,8,9],env:"戶外",groups:["親子","情侶","背包客"],transit:4},
"gamcheon":{pop:92,months:[3,4,5,9,10,11],env:"戶外",groups:["情侶","背包客"],transit:3},
"bulguksa":{pop:85,months:[4,5,10,11],env:"戶外",groups:["長輩","親子"],transit:2},
"seongsan":{pop:93,months:[4,5,6,9,10],env:"戶外",groups:["背包客","情侶","親子"],transit:2},
"jeonju-hanok":{pop:87,months:[4,5,9,10,11],env:"混合",groups:["親子","長輩","情侶"],transit:3},
"suwon-hwaseong":{pop:78,months:[4,5,9,10],env:"戶外",groups:["長輩","背包客","親子"],transit:3},
"songdo":{pop:75,months:[4,5,6,9,10],env:"戶外",groups:["情侶","親子","長輩"],transit:3}
};
DEFAULT_SPOTS.forEach(s=>{Object.assign(s,EXTRA[s.id]); s.published=true;});
/* ---------- 資料層：預設資料 + 本機編輯覆蓋（後臺管理） ----------
   GitHub Pages 為靜態網站，後臺編輯存在 localStorage；
   匯出 JSON 交管理者寫回程式後發布，才會對所有訪客生效。 */
const SPOTS_KEY="koreaTripPlanner.spots.v1";
const LOG_KEY="koreaTripPlanner.adminLog.v1";
function cloneSpots(list){return JSON.parse(JSON.stringify(list));}
function normalizeSpot(raw){
const s=Object.assign({},raw||{});
s.id=String(s.id||"").trim();
s.name=String(s.name||"").trim();
s.ko=String(s.ko||"");
s.region=String(s.region||"未分類").trim()||"未分類";
s.theme=String(s.theme||"未分類").trim()||"未分類";
s.img=String(s.img||"");
s.hours=Number(s.hours);
s.cost=Number(s.cost);
s.costLabel=String(s.costLabel||(s.cost>0?("門票約 ₩"+s.cost.toLocaleString()):"免費參觀"));
s.transport=String(s.transport||"");
s.season=String(s.season||"");
s.hot=!!s.hot;
s.desc=String(s.desc||"");
s.pop=(s.pop===null||s.pop===undefined||s.pop==="")?null:Number(s.pop);
s.months=Array.isArray(s.months)?s.months.map(Number).filter(m=>m>=1&&m<=12):[];
s.env=["室內","戶外","混合"].includes(s.env)?s.env:"戶外";
s.groups=Array.isArray(s.groups)?s.groups.map(String).filter(Boolean):[];
s.transit=(s.transit===null||s.transit===undefined||s.transit==="")?null:Number(s.transit);
s.published=s.published!==false;
return s;
}
function loadSpots(){
try{
const raw=localStorage.getItem(SPOTS_KEY);
if(raw){const list=JSON.parse(raw);
if(Array.isArray(list)&&list.length) return list.map(normalizeSpot).filter(x=>x.id&&x.name);}
}catch(e){}
return cloneSpots(DEFAULT_SPOTS);
}
let SPOTS=loadSpots();
let spotById={};
let REGIONS=[],THEMES=[],ALL_REGIONS=[],ALL_THEMES=[];
function publishedSpots(){return SPOTS.filter(s=>s.published!==false);}
function refreshDimensions(){
spotById=Object.fromEntries(SPOTS.map(s=>[s.id,s]));
const pub=publishedSpots();
REGIONS=[...new Set(pub.map(s=>s.region))];
THEMES=[...new Set(pub.map(s=>s.theme))];
ALL_REGIONS=[...new Set(SPOTS.map(s=>s.region))];
ALL_THEMES=[...new Set(SPOTS.map(s=>s.theme))];
}
refreshDimensions();
function saveSpots(){try{localStorage.setItem(SPOTS_KEY,JSON.stringify(SPOTS));}catch(e){}}
function esc(v){return String(v===null||v===undefined?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const $ = sel => document.querySelector(sel);
const fmtKRW = n => "₩" + Math.round(n).toLocaleString("ko-KR");
const STORAGE_KEY = "koreaTripPlanner.v1";
let state = loadState();
function loadState(){
try{
const raw = localStorage.getItem(STORAGE_KEY);
if(raw){ const s = JSON.parse(raw); if(s && s.days && s.plan) return s;}
}catch(e){}
return {days:3, plan:{1:[],2:[],3:[]}};
}
function saveState(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state));}catch(e){}}
function ensureDays(){
for(let d=1; d<=state.days; d++) if(!Array.isArray(state.plan[d])) state.plan[d]=[];
Object.keys(state.plan).forEach(d=>{ if(+d>state.days) delete state.plan[d];});
}
let toastTimer=null;
function toast(msg){
const t=$("#toast"); t.textContent=msg; t.classList.add("show");
clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("show"),2600);
}
/* ================= 交叉篩選（Crossfilter） ================= */
const ENVS=["戶外","混合","室內"];
const GROUPS=["親子","情侶","長輩","背包客"];
const BUDGETS=[
{id:"free",label:"免費",test:s=>s.cost===0},
{id:"low",label:"₩1–3,000",test:s=>s.cost>0&&s.cost<=3000},
{id:"mid",label:"₩3,001–10,000",test:s=>s.cost>3000&&s.cost<=10000},
{id:"high",label:"₩10,000+",test:s=>s.cost>10000}
];
const HOUR_BUCKETS=[
{id:"short",label:"≤2 小時",test:s=>s.hours<=2},
{id:"half",label:"2–3 小時",test:s=>s.hours>2&&s.hours<=3},
{id:"long",label:">3 小時",test:s=>s.hours>3}
];
const REGION_COLORS={"首爾":"#e63b4e","釜山":"#0e9594","慶州":"#f2a03d","濟州":"#2b5ea7","全州":"#7b5ea7","水原":"#4c956c","仁川":"#5b8e7d"};
const THEME_COLORS={"歷史古蹟":"#b5651d","購物美食":"#e63b4e","城市夜景":"#2b5ea7","文化藝術":"#7b5ea7","自然風光":"#0e9594"};
const FALLBACK_COLORS=["#e63b4e","#0e9594","#f2a03d","#2b5ea7","#7b5ea7","#4c956c","#b5651d","#5b8e7d"];
function paletteColor(map,key){if(map[key])return map[key];
let h=0;for(const c of String(key))h=(h*31+c.charCodeAt(0))>>>0;
return FALLBACK_COLORS[h%FALLBACK_COLORS.length];}
const regionColor=r=>paletteColor(REGION_COLORS,r);
const themeColor=t=>paletteColor(THEME_COLORS,t);
const filters={region:new Set(),theme:new Set(),env:new Set(),group:new Set(),
budget:new Set(),hours:new Set(),month:null,search:"",sort:"pop"};
function passes(s,except){
if(except!=="region"&&filters.region.size&&!filters.region.has(s.region))return false;
if(except!=="theme"&&filters.theme.size&&!filters.theme.has(s.theme))return false;
if(except!=="env"&&filters.env.size&&!filters.env.has(s.env))return false;
if(except!=="group"&&filters.group.size&&!s.groups.some(g=>filters.group.has(g)))return false;
if(except!=="budget"&&filters.budget.size&&!BUDGETS.some(b=>filters.budget.has(b.id)&&b.test(s)))return false;
if(except!=="hours"&&filters.hours.size&&!HOUR_BUCKETS.some(b=>filters.hours.has(b.id)&&b.test(s)))return false;
if(except!=="month"&&filters.month&&!s.months.includes(filters.month))return false;
if(filters.search&&!(s.name+s.ko+s.region+s.theme+s.env+s.groups.join("")+s.desc).toLowerCase().includes(filters.search))return false;
return true;
}
const filtered=(except)=>publishedSpots().filter(s=>passes(s,except));
function toggleFilter(dim,value){
if(dim==="month"){filters.month=filters.month===value?null:value;}
else if(filters[dim].has(value))filters[dim].delete(value);
else filters[dim].add(value);
renderDashboard();
}
function clearFilters(){
["region","theme","env","group","budget","hours"].forEach(d=>filters[d].clear());
filters.month=null;filters.search="";$("#searchInput").value="";
renderDashboard();
}
function activeFilterCount(){
return filters.region.size+filters.theme.size+filters.env.size+filters.group.size+
filters.budget.size+filters.hours.size+(filters.month?1:0)+(filters.search?1:0);
}
/* ---------- 篩選器 UI ---------- */
function chipGroup(dim,label,values){
return `<div class="filter-group"><span class="filter-label">${label}</span><div class="chips">`+
values.map(v=>`<button type="button" class="chip ${filters[dim].has(v)?"on":""}" data-chip="${dim}:${v}">${v}</button>`).join("")+
`</div></div>`;
}
function renderFilterUI(){
$("#filterGroups").innerHTML=
chipGroup("region","地區",REGIONS)+
chipGroup("theme","主題",THEMES)+
chipGroup("env","室內／戶外",ENVS)+
chipGroup("group","適合族群",GROUPS)+
`<div class="filter-group"><span class="filter-label">預算（門票）</span><div class="chips">`+
BUDGETS.map(b=>`<button type="button" class="chip ${filters.budget.has(b.id)?"on":""}" data-chip="budget:${b.id}">${b.label}</button>`).join("")+`</div></div>`+
`<div class="filter-group"><span class="filter-label">停留時數</span><div class="chips">`+
HOUR_BUCKETS.map(b=>`<button type="button" class="chip ${filters.hours.has(b.id)?"on":""}" data-chip="hours:${b.id}">${b.label}</button>`).join("")+`</div></div>`+
`<div class="filter-group"><span class="filter-label">適合月份</span><div class="chips">`+
Array.from({length:12},(_,i)=>`<button type="button" class="chip chip-month ${filters.month===i+1?"on":""}" data-chip="month:${i+1}">${i+1}月</button>`).join("")+`</div></div>`;
const parts=[];
if(filters.region.size)parts.push("地區："+[...filters.region].join("、"));
if(filters.theme.size)parts.push("主題："+[...filters.theme].join("、"));
if(filters.env.size)parts.push("環境："+[...filters.env].join("、"));
if(filters.group.size)parts.push("族群："+[...filters.group].join("、"));
if(filters.budget.size)parts.push("預算："+BUDGETS.filter(b=>filters.budget.has(b.id)).map(b=>b.label).join("、"));
if(filters.hours.size)parts.push("時數："+HOUR_BUCKETS.filter(b=>filters.hours.has(b.id)).map(b=>b.label).join("、"));
if(filters.month)parts.push("月份："+filters.month+"月");
if(filters.search)parts.push("關鍵字："+filters.search);
$("#activeFilters").textContent=parts.length?("目前篩選 — "+parts.join("｜")):`目前未套用篩選，顯示全部 ${publishedSpots().length} 個景點。`;
}
/* ---------- KPI ---------- */
const avg=(list,f)=>list.length?list.reduce((a,s)=>a+f(s),0)/list.length:0;
function renderKPIs(list){
const regions=new Set(list.map(s=>s.region)).size;
const free=list.filter(s=>s.cost===0).length;
const kpis=[
["符合景點",list.length+" 個","共 "+publishedSpots().length+" 個"],
["涵蓋地區",regions+" 區",REGIONS.length+" 區總覽"],
["平均門票",fmtKRW(avg(list,s=>s.cost)),"概估"],
["平均停留",avg(list,s=>s.hours).toFixed(1)+" 小時","每景點"],
["免費景點",free+" 個",list.length?Math.round(free/list.length*100)+"% 占比":"—"],
["平均熱門度",Math.round(avg(list,s=>s.pop))+" / 100","編輯評分"],
["平均交通便利",avg(list,s=>s.transit).toFixed(1)+" / 5","編輯評分"]
];
$("#kpiGrid").innerHTML=kpis.map(([t,v,sub])=>
`<div class="kpi-card"><span class="kpi-title">${t}</span><strong class="kpi-value">${v}</strong><span class="kpi-sub">${sub}</span></div>`).join("");
}
/* ---------- 圖表：共用長條 ---------- */
function barChart(rows,{dim,colorOf,attr}={}){
const max=Math.max(1,...rows.map(r=>r.value));
return `<div class="bars">`+rows.map(r=>`
<button type="button" class="bar-row ${r.active?"active":""}" ${attr||"data-chart"}="${dim}:${esc(r.key)}" title="點選篩選：${esc(r.label)}">
<span class="bar-label">${r.label}</span>
<span class="bar-track"><span class="bar-fill" style="width:${r.value/max*100}%;background:${colorOf?colorOf(r):"var(--teal)"}"></span></span>
<span class="bar-value">${r.valueLabel!==undefined?r.valueLabel:r.value}</span>
</button>`).join("")+`</div>`;
}
function renderRegionChart(){
const base=filtered("region");
const rows=REGIONS.map(r=>({key:r,label:r,value:base.filter(s=>s.region===r).length,active:filters.region.has(r)}));
$("#chartRegion").innerHTML=barChart(rows,{dim:"region",colorOf:r=>regionColor(r.key)});
}
function renderBudgetChart(){
const base=filtered("budget");
const rows=BUDGETS.map(b=>({key:b.id,label:b.label,value:base.filter(b.test).length,active:filters.budget.has(b.id)}));
$("#chartBudget").innerHTML=barChart(rows,{dim:"budget",colorOf:()=>"var(--coral)"});
}
/* ---------- 圖表：主題甜甜圈 ---------- */
function renderThemeChart(){
const base=filtered("theme");
const rows=THEMES.map(t=>({key:t,value:base.filter(s=>s.theme===t).length})).filter(r=>r.value>0);
const total=rows.reduce((a,r)=>a+r.value,0)||1;
const R=70,C=2*Math.PI*R;let offset=0;
const segs=rows.map(r=>{
const len=r.value/total*C;
const seg=`<circle cx="90" cy="90" r="${R}" fill="none" stroke="${themeColor(r.key)}" stroke-width="30"
stroke-dasharray="${Math.max(len-2,0)} ${C-len+2}" stroke-dashoffset="${-offset}"
class="donut-seg ${filters.theme.has(r.key)?"active":""}" data-chart="theme:${r.key}"><title>${r.key}：${r.value} 個（點選篩選）</title></circle>`;
offset+=len;return seg;
}).join("");
const legend=rows.map(r=>`<button type="button" class="legend-item ${filters.theme.has(r.key)?"active":""}" data-chart="theme:${r.key}">
<span class="legend-dot" style="background:${themeColor(r.key)}"></span>${r.key}<strong>${r.value}</strong></button>`).join("");
$("#chartTheme").innerHTML=`<div class="donut-wrap">
<svg viewBox="0 0 180 180" class="donut" role="img" aria-label="主題分布甜甜圈圖">
<g transform="rotate(-90 90 90)">${segs}</g>
<text x="90" y="86" text-anchor="middle" class="donut-center">${total}</text>
<text x="90" y="108" text-anchor="middle" class="donut-sub">個景點</text>
</svg><div class="legend">${legend}</div></div>`;
}
/* ---------- 圖表：地區 × 主題矩陣 ---------- */
function heatColor(v,max){
if(!v)return "#f4efe6";
const t=0.18+0.82*(v/max);
return `rgba(230,59,78,${t.toFixed(2)})`;
}
function renderMatrix(){
const base=publishedSpots().filter(s=>passes(s,"region")&&passes(s,"theme")&&
(!filters.env.size||filters.env.has(s.env))&&
(!filters.group.size||s.groups.some(g=>filters.group.has(g)))&&
(!filters.budget.size||BUDGETS.some(b=>filters.budget.has(b.id)&&b.test(s)))&&
(!filters.hours.size||HOUR_BUCKETS.some(b=>filters.hours.has(b.id)&&b.test(s)))&&
(!filters.month||s.months.includes(filters.month))&&
(!filters.search||(s.name+s.ko+s.region+s.theme+s.desc).toLowerCase().includes(filters.search)));
const cell=(r,t)=>base.filter(s=>s.region===r&&s.theme===t).length;
const max=Math.max(1,...REGIONS.flatMap(r=>THEMES.map(t=>cell(r,t))));
let html=`<table class="heat-table"><thead><tr><th>地區＼主題</th>${THEMES.map(t=>`<th>${t}</th>`).join("")}<th>小計</th></tr></thead><tbody>`;
REGIONS.forEach(r=>{
let rowTotal=0;
const cells=THEMES.map(t=>{const v=cell(r,t);rowTotal+=v;
const on=filters.region.has(r)&&filters.theme.has(t);
return `<td><button type="button" class="heat-cell ${on?"active":""}" data-matrix="${r}:${t}"
style="background:${heatColor(v,max)};color:${v/max>0.55?"#fff":"var(--ink)"}"
title="${r} × ${t}：${v} 個景點（點選篩選）">${v||"·"}</button></td>`;}).join("");
html+=`<tr><th>${r}</th>${cells}<td class="heat-total">${rowTotal}</td></tr>`;
});
html+=`</tbody></table>`;
$("#chartMatrix").innerHTML=html;
}
/* ---------- 圖表：散佈圖 ---------- */
function renderScatter(list){
const W=720,H=340,padL=64,padR=24,padT=18,padB=46;
const maxCost=Math.max(5000,...list.map(s=>s.cost))*1.12;
const maxHours=Math.max(4,...list.map(s=>s.hours))*1.15;
const x=v=>padL+(v/maxCost)*(W-padL-padR);
const y=v=>H-padB-(v/maxHours)*(H-padT-padB);
const gridY=[0,1,2,3,4].filter(v=>v<=maxHours).map(v=>
`<line x1="${padL}" y1="${y(v)}" x2="${W-padR}" y2="${y(v)}" class="grid-line"/>
<text x="${padL-8}" y="${y(v)+4}" text-anchor="end" class="axis-text">${v}h</text>`).join("");
const gridX=[0,5000,10000,15000,20000].filter(v=>v<=maxCost).map(v=>
`<line x1="${x(v)}" y1="${padT}" x2="${x(v)}" y2="${H-padB}" class="grid-line"/>
<text x="${x(v)}" y="${H-padB+20}" text-anchor="middle" class="axis-text">₩${v/1000}k</text>`).join("");
const pts=list.map(s=>`<circle cx="${x(s.cost).toFixed(1)}" cy="${y(s.hours).toFixed(1)}"
r="${(5+s.pop/12).toFixed(1)}" fill="${regionColor(s.region)}" fill-opacity="0.72"
stroke="#fff" stroke-width="1.5" class="scatter-pt" data-goto="${s.id}">
<title>${s.name}（${s.region}）門票 ${s.cost?fmtKRW(s.cost):"免費"}・停留 ${s.hours} 小時・熱門度 ${s.pop}</title></circle>
<text x="${x(s.cost).toFixed(1)}" y="${(y(s.hours)-14).toFixed(1)}" text-anchor="middle" class="pt-label">${s.name}</text>`).join("");
const legend=REGIONS.filter(r=>list.some(s=>s.region===r)).map(r=>
`<span class="legend-item static"><span class="legend-dot" style="background:${regionColor(r)}"></span>${r}</span>`).join("");
$("#chartScatter").innerHTML=list.length?
`<svg viewBox="0 0 ${W} ${H}" class="scatter" role="img" aria-label="門票費用與停留時數散佈圖">
${gridY}${gridX}
<text x="${(W+padL)/2}" y="${H-6}" text-anchor="middle" class="axis-title">門票費用（韓元）→</text>
<text x="16" y="${H/2}" text-anchor="middle" transform="rotate(-90 16 ${H/2})" class="axis-title">停留時數</text>
${pts}</svg><div class="legend legend-row">${legend}</div>`
:`<p class="chart-empty">目前篩選下沒有景點可繪製。</p>`;
}
/* ---------- 圖表：季節熱力圖 ---------- */
function renderSeason(){
const base=filtered("month");
const cell=(r,m)=>base.filter(s=>s.region===r&&s.months.includes(m)).length;
const max=Math.max(1,...REGIONS.flatMap(r=>Array.from({length:12},(_,i)=>cell(r,i+1))));
let html=`<table class="heat-table season-table"><thead><tr><th>地區＼月份</th>${
Array.from({length:12},(_,i)=>`<th class="${filters.month===i+1?"col-active":""}">${i+1}月</th>`).join("")}</tr></thead><tbody>`;
REGIONS.forEach(r=>{
const cells=Array.from({length:12},(_,i)=>{const m=i+1,v=cell(r,m);
const t=v?0.15+0.85*(v/max):0;
return `<td><button type="button" class="heat-cell ${filters.month===m?"active":""}" data-chart="month:${m}"
style="background:${v?`rgba(14,149,148,${t.toFixed(2)})`:"#f4efe6"};color:${t>0.6?"#fff":"var(--ink)"}"
title="${r} ${m}月：${v} 個適合景點（點選篩選月份）">${v||"·"}</button></td>`;}).join("");
html+=`<tr><th>${r}</th>${cells}</tr>`;
});
html+=`</tbody></table>`;
$("#chartSeason").innerHTML=html;
}
/* ---------- 自動洞察 ---------- */
function renderInsights(list){
const el=$("#insights");
if(!list.length){el.innerHTML=`<li>目前條件下沒有符合的景點，建議放寬篩選或清除全部篩選重新探索。</li>`;return;}
const byRegion=REGIONS.map(r=>[r,list.filter(s=>s.region===r).length]).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]);
const byTheme=THEMES.map(t=>[t,list.filter(s=>s.theme===t).length]).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]);
const free=list.filter(s=>s.cost===0).length;
const monthCount=Array.from({length:12},(_,i)=>[i+1,list.filter(s=>s.months.includes(i+1)).length]).sort((a,b)=>b[1]-a[1]);
const top=[...list].sort((a,b)=>b.pop-a.pop)[0];
const cheapestPaid=list.filter(s=>s.cost>0).sort((a,b)=>a.cost-b.cost)[0];
const totalHours=list.reduce((a,s)=>a+s.hours,0);
const daysNeeded=Math.max(1,Math.ceil(totalHours/7));
const items=[
`目前條件下共 <strong>${list.length} 個</strong>景點，選擇最多的是<strong>${byRegion[0][0]}</strong>（${byRegion[0][1]} 個），主題以<strong>${byTheme[0][0]}</strong>為主（${byTheme[0][1]} 個）。`,
`平均門票 <strong>${fmtKRW(avg(list,s=>s.cost))}</strong>，免費景點占 <strong>${Math.round(free/list.length*100)}%</strong>${cheapestPaid?`，付費中最便宜的是「${cheapestPaid.name}」（${fmtKRW(cheapestPaid.cost)}）`:""}。`,
`最適合出發的月份是 <strong>${monthCount[0][0]} 月</strong>（${monthCount[0][1]} 個景點適季），其次是 ${monthCount[1][0]} 月（${monthCount[1][1]} 個）。`,
`熱門度最高的是「<strong>${top.name}</strong>」（${top.pop}/100，${top.region}），建議優先排入行程。`,
`全部走完約需 <strong>${totalHours.toFixed(1)} 小時</strong>停留時間，以每天 7 小時估算約 <strong>${daysNeeded} 天</strong>行程。`
];
el.innerHTML=items.map(t=>`<li>${t}</li>`).join("");
}
/* ---------- 景點清單 ---------- */
function inPlan(id){ return Object.values(state.plan).some(list=>list.includes(id));}
const SORTERS={
pop:(a,b)=>b.pop-a.pop, costAsc:(a,b)=>a.cost-b.cost, costDesc:(a,b)=>b.cost-a.cost,
hoursAsc:(a,b)=>a.hours-b.hours, hoursDesc:(a,b)=>b.hours-a.hours, transit:(a,b)=>b.transit-a.transit
};
function spotCard(s,prefix){
return `
<article class="spot-card" id="${prefix}${esc(s.id)}">
<div class="photo"><img src="${esc(s.img)}" alt="${esc(s.name)}真實照片" loading="lazy">
<div class="spot-tags"><span>${esc(s.region)}</span><span>${esc(s.theme)}</span><span>${esc(s.env)}</span></div>
<span class="pop-badge">熱門度 ${s.pop===null?"—":s.pop}</span></div>
<div class="spot-body">
<h3>${esc(s.name)}<span class="ko">${esc(s.ko)}</span></h3>
<p class="spot-desc">${esc(s.desc)}</p>
<dl class="spot-meta">
<div><dt>建議停留</dt><dd>約 ${s.hours} 小時</dd></div>
<div><dt>最佳季節</dt><dd>${esc(s.season)}</dd></div>
<div><dt>適合月份</dt><dd>${s.months.length===12?"全年":(s.months.length?s.months.join("、")+" 月":"—")}</dd></div>
<div><dt>適合族群</dt><dd>${esc(s.groups.join("、")||"—")}</dd></div>
<div><dt>交通便利度</dt><dd>${s.transit?("●".repeat(s.transit)+"○".repeat(Math.max(0,5-s.transit))+" "+s.transit+"/5"):"—"}</dd></div>
<div><dt>熱門度</dt><dd>${s.pop===null?"—":s.pop+" / 100"}</dd></div>
<div style="grid-column:1/-1"><dt>交通方式</dt><dd>${esc(s.transport)}</dd></div>
</dl>
<div class="spot-foot">
<div class="spot-price">${s.cost>0?fmtKRW(s.cost):"免費"}<small>${esc(s.costLabel)}，僅供參考</small></div>
<button class="btn btn-primary btn-small ${inPlan(s.id)?"btn-added":""}" data-add="${esc(s.id)}">${inPlan(s.id)?"✓ 已加入":"＋ 加入行程"}</button>
</div>
</div>
</article>`;
}
function renderSpots(list){
const sorted=[...list].sort(SORTERS[filters.sort]||SORTERS.pop);
$("#resultCount").textContent=`共 ${sorted.length} 個景點`+(activeFilterCount()?"（已套用交叉篩選）":"");
$("#emptyState").hidden=sorted.length>0;
$("#spotGrid").innerHTML=sorted.map(s=>spotCard(s,"spot-")).join("");
}
/* ---------- 儀表板總渲染 ---------- */
function renderDashboard(){
const list=filtered();
renderFilterUI();
renderKPIs(list);
renderRegionChart();
renderThemeChart();
renderMatrix();
renderScatter(list);
renderSeason();
renderBudgetChart();
renderInsights(list);
renderSpots(list);
}
/* ---------- 推薦路線 ---------- */
function renderRoutes(){
$("#routeGrid").innerHTML=ROUTES.map(r=>`
<article class="route-card">
<div class="photo"><img src="${r.img}" alt="${r.title}" loading="lazy"></div>
<div class="route-body">
<span class="route-days">${r.days} 天路線</span>
<h3>${r.title}</h3><p>${r.desc}</p>
<ul class="route-list">${r.plan.map((day,i)=>`<li>第 ${i+1} 天：${day.map(id=>spotById[id]?spotById[id].name:id).join(" → ")}</li>`).join("")}</ul>
<button class="btn btn-primary" data-route="${r.id}">一鍵載入這條路線</button>
</div>
</article>`).join("");
}
/* ---------- 行程規劃器 ---------- */
function renderDayOptions(){
$("#daysSelect").innerHTML=Array.from({length:10},(_,i)=>`<option value="${i+1}" ${state.days===i+1?"selected":""}>${i+1} 天</option>`).join("");
["#targetDay","#frontTargetDay"].forEach(sel=>{
const el=$(sel); if(!el) return;
const cur=el.value;
el.innerHTML=Array.from({length:state.days},(_,i)=>`<option value="${i+1}">第 ${i+1} 天</option>`).join("");
if(cur && +cur<=state.days) el.value=cur;
});
}
function dayStats(list){
return {count:list.length,
hours:list.reduce((a,id)=>a+(spotById[id]?spotById[id].hours:0),0),
cost:list.reduce((a,id)=>a+(spotById[id]?spotById[id].cost:0),0)};
}
function renderPlannerAnalysis(){
const days=Array.from({length:state.days},(_,i)=>dayStats(state.plan[i+1]||[]));
const totalCost=days.reduce((a,d)=>a+d.cost,0);
const totalHours=days.reduce((a,d)=>a+d.hours,0);
const totalCount=days.reduce((a,d)=>a+d.count,0);
const regions=new Set(Object.values(state.plan).flat().filter(id=>spotById[id]).map(id=>spotById[id].region)).size;
const kpis=[
["行程天數",state.days+" 天"],["已排景點",totalCount+" 個"],["涵蓋地區",regions+" 區"],
["門票總估計",fmtKRW(totalCost)],["約台幣","NT$"+Math.round(totalCost*0.024).toLocaleString()],
["總停留時數",totalHours.toFixed(1)+" 小時"],
["平均每日費用",fmtKRW(state.days?totalCost/state.days:0)],
["平均每日時數",(state.days?totalHours/state.days:0).toFixed(1)+" 小時"]
];
$("#plannerKpis").innerHTML=kpis.map(([t,v])=>
`<div class="kpi-card"><span class="kpi-title">${t}</span><strong class="kpi-value">${v}</strong></div>`).join("");
const W=720,H=260,padL=44,padR=16,padT=26,padB=36;
const maxCost=Math.max(1000,...days.map(d=>d.cost));
const maxHours=Math.max(4,...days.map(d=>d.hours));
const slot=(W-padL-padR)/Math.max(state.days,1);
const bw=Math.min(34,slot/3);
const baseY=H-padB;
const bars=days.map((d,i)=>{
const cx=padL+slot*i+slot/2;
const ch=(d.cost/maxCost)*(H-padT-padB), hh=(d.hours/maxHours)*(H-padT-padB);
return `<rect x="${(cx-bw-2).toFixed(1)}" y="${(baseY-ch).toFixed(1)}" width="${bw}" height="${ch.toFixed(1)}" rx="4" fill="#e63b4e"><title>第 ${i+1} 天門票 ${fmtKRW(d.cost)}</title></rect>
<rect x="${(cx+2).toFixed(1)}" y="${(baseY-hh).toFixed(1)}" width="${bw}" height="${hh.toFixed(1)}" rx="4" fill="#0e9594"><title>第 ${i+1} 天停留 ${d.hours} 小時</title></rect>
<text x="${cx}" y="${baseY+20}" text-anchor="middle" class="axis-text light-axis">第${i+1}天</text>
<text x="${cx}" y="${(baseY-Math.max(ch,hh)-8).toFixed(1)}" text-anchor="middle" class="pt-label light-label">${d.count}個</text>`;
}).join("");
$("#plannerChart").innerHTML=
`<svg viewBox="0 0 ${W} ${H}" class="planner-svg" role="img" aria-label="每日費用與時數長條圖">
<line x1="${padL}" y1="${baseY}" x2="${W-padR}" y2="${baseY}" class="grid-line"/>
${bars}</svg>
<div class="legend legend-row">
<span class="legend-item static light-legend"><span class="legend-dot" style="background:#e63b4e"></span>門票費用</span>
<span class="legend-item static light-legend"><span class="legend-dot" style="background:#0e9594"></span>停留時數</span>
</div>`;
}
function renderPlanner(){
ensureDays(); renderDayOptions();
let totalCost=0,totalCount=0;
$("#daysGrid").innerHTML=Array.from({length:state.days},(_,i)=>{
const d=i+1,list=state.plan[d],st=dayStats(list);
totalCost+=st.cost; totalCount+=st.count;
const items=list.map((id,idx)=>{const s=spotById[id];if(!s)return "";return `
<li class="day-item">
<img src="${esc(s.img)}" alt="${esc(s.name)}">
<div class="info"><div class="name">${idx+1}. ${esc(s.name)}</div>
<div class="sub">${esc(s.region)} ・ 約 ${s.hours} 小時 ・ ${s.cost?fmtKRW(s.cost):"免費"}</div></div>
<div class="item-btns">
<button data-move="${d}:${idx}:-1" title="上移" aria-label="上移">↑</button>
<button data-move="${d}:${idx}:1" title="下移" aria-label="下移">↓</button>
<button data-daymove="${d}:${idx}:-1" title="移到前一天" aria-label="移到前一天">◀</button>
<button data-daymove="${d}:${idx}:1" title="移到後一天" aria-label="移到後一天">▶</button>
<button class="remove" data-remove="${d}:${idx}" title="移除" aria-label="移除">✕</button>
</div>
</li>`;}).join("");
return `<div class="day-card">
<h3>第 ${d} 天 <span>${st.count} 個景點 ・ 約 ${st.hours} 小時</span></h3>
${list.length?`<ol class="day-items">${items}</ol>`:`<div class="day-empty">還沒有景點<br>從上方景點卡加入吧</div>`}
<div class="day-total"><span>當日門票估計</span><strong>${fmtKRW(st.cost)}</strong></div>
</div>`;
}).join("");
$("#plannerSummary").innerHTML=
`已排 <strong>${totalCount}</strong> 個景點 ／ ${state.days} 天<br>門票總估計 <strong>${fmtKRW(totalCost)}</strong>（約 NT$${Math.round(totalCost*0.024).toLocaleString()}，匯率僅供參考）`;
renderPlannerAnalysis();
saveState();
}
function refreshSpots(){ renderSpots(filtered()); renderFrontSpots();}
function addSpot(id){
if(!spotById[id]) return;
const sel=currentView==="dashboard"?$("#targetDay"):$("#frontTargetDay");
const day=+((sel&&sel.value)||1);
if(state.plan[day].includes(id)){ toast(`「${spotById[id].name}」已經在第 ${day} 天了`); return;}
state.plan[day].push(id);
renderPlanner(); refreshSpots();
toast(`已把「${spotById[id].name}」加入第 ${day} 天`);
}
function loadRoute(routeId){
const r=ROUTES.find(x=>x.id===routeId); if(!r) return;
const hasItems=Object.values(state.plan).some(l=>l.length);
if(hasItems &&!confirm(`載入「${r.title}」會取代目前的行程，確定嗎？`)) return;
state={days:r.days,plan:{}};
r.plan.forEach((day,i)=>state.plan[i+1]=day.filter(id=>spotById[id]));
renderPlanner(); refreshSpots();
navigate("home","planner");
toast(`已載入「${r.title}」，可以再依你的步調調整`);
}
function exportText(){
const lines=[`我的韓國行程（${state.days} 天）`,"=".repeat(28),""];
let total=0;
for(let d=1;d<=state.days;d++){
const list=state.plan[d],st=dayStats(list); total+=st.cost;
lines.push(`${st.count} 個景點，約 ${st.hours} 小時，門票估計 ${fmtKRW(st.cost)}`);
if(!list.length) lines.push(" （尚未安排）");
list.forEach((id,i)=>{const s=spotById[id];if(!s)return;
lines.push(` ${i+1}. ${s.name}（${s.ko}）— ${s.region}，約 ${s.hours} 小時，${s.costLabel}`);
lines.push(` 交通：${s.transport}`);});
lines.push("");
}
lines.push(`門票總估計：${fmtKRW(total)}（僅供參考，不含交通住宿餐飲）`);
lines.push("由「韓國漫遊 Korea Trip Planner」產生");
const blob=new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"});
const a=document.createElement("a");
a.href=URL.createObjectURL(blob); a.download="korea-trip-itinerary.txt"; a.click();
URL.revokeObjectURL(a.href);
toast("行程文字檔已下載");
}
/* ================= 前台網站（最一開始的內容） ================= */
const frontFilters={region:"all",theme:"all",search:"",sort:"pop"};
function renderFront(){
const pub=publishedSpots();
$("#heroSpotCount").textContent=pub.length;
$("#heroRegionCount").textContent=REGIONS.length;
const hot=pub.filter(s=>s.hot).sort((a,b)=>(b.pop||0)-(a.pop||0));
const hotList=(hot.length?hot:[...pub].sort((a,b)=>(b.pop||0)-(a.pop||0))).slice(0,6);
$("#hotGrid").innerHTML=hotList.map(s=>`
<a class="hot-card" href="#explore-front" data-hot="${esc(s.id)}">
<span class="hot-badge">熱門度 ${s.pop===null?"—":s.pop}</span>
<img src="${esc(s.img)}" alt="${esc(s.name)}真實照片" loading="lazy">
<div class="hot-info"><h3>${esc(s.name)}<span class="ko"> ${esc(s.ko)}</span></h3>
<p>${esc(s.region)} ・ ${esc(s.theme)} ・ ${esc(s.desc.slice(0,42))}…</p></div>
</a>`).join("");
const regionSel=$("#frontRegion"),themeSel=$("#frontTheme");
regionSel.innerHTML=`<option value="all">全部地區</option>`+REGIONS.map(r=>`<option value="${esc(r)}">${esc(r)}</option>`).join("");
themeSel.innerHTML=`<option value="all">全部主題</option>`+THEMES.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join("");
if(!REGIONS.includes(frontFilters.region))frontFilters.region="all";
if(!THEMES.includes(frontFilters.theme))frontFilters.theme="all";
regionSel.value=frontFilters.region; themeSel.value=frontFilters.theme;
$("#frontSort").value=frontFilters.sort;
renderFrontSpots();
}
function frontFiltered(){
return publishedSpots().filter(s=>
(frontFilters.region==="all"||s.region===frontFilters.region)&&
(frontFilters.theme==="all"||s.theme===frontFilters.theme)&&
(!frontFilters.search||(s.name+s.ko+s.region+s.theme+s.env+s.groups.join("")+s.desc).toLowerCase().includes(frontFilters.search))
).sort(SORTERS[frontFilters.sort]||SORTERS.pop);
}
function renderFrontSpots(){
const list=frontFiltered();
$("#frontResultCount").textContent=`共 ${list.length} 個景點`;
$("#frontEmptyState").hidden=list.length>0;
$("#frontSpotGrid").innerHTML=list.map(s=>spotCard(s,"front-spot-")).join("");
}
/* ================= 後臺管理儀表板 ================= */
function loadLog(){
try{const list=JSON.parse(localStorage.getItem(LOG_KEY)||"[]");
if(Array.isArray(list))return list;}catch(e){}
return [];
}
let adminLog=loadLog();
function logAction(type,detail){
adminLog.unshift({time:new Date().toISOString(),type,detail});
adminLog=adminLog.slice(0,100);
try{localStorage.setItem(LOG_KEY,JSON.stringify(adminLog));}catch(e){}
}
const FIELD_CHECKS=[
{key:"name",label:"名稱",test:s=>!!s.name},
{key:"ko",label:"韓文名",test:s=>!!s.ko},
{key:"region",label:"地區",test:s=>!!s.region&&s.region!=="未分類"},
{key:"theme",label:"主題",test:s=>!!s.theme&&s.theme!=="未分類"},
{key:"img",label:"照片",test:s=>/^https?:\/\//.test(s.img||"")},
{key:"desc",label:"簡介",test:s=>(s.desc||"").length>=10},
{key:"cost",label:"門票",test:s=>Number.isFinite(s.cost)&&s.cost>=0&&s.cost<=200000},
{key:"hours",label:"停留時數",test:s=>Number.isFinite(s.hours)&&s.hours>0&&s.hours<=12},
{key:"pop",label:"熱門度",test:s=>s.pop!==null&&s.pop>=0&&s.pop<=100},
{key:"env",label:"室內/戶外",test:s=>["室內","戶外","混合"].includes(s.env)},
{key:"groups",label:"適合族群",test:s=>s.groups.length>0},
{key:"months",label:"適合月份",test:s=>s.months.length>0},
{key:"transit",label:"交通便利度",test:s=>s.transit!==null&&s.transit>=1&&s.transit<=5},
{key:"transport",label:"交通方式",test:s=>!!s.transport},
{key:"season",label:"最佳季節",test:s=>!!s.season}
];
function completenessStats(){
return FIELD_CHECKS.map(f=>{
const ok=SPOTS.filter(f.test).length;
return {key:f.key,label:f.label,ok,total:SPOTS.length,
pct:SPOTS.length?Math.round(ok/SPOTS.length*100):100,missing:SPOTS.length-ok};
});
}
function overallCompleteness(){
const stats=completenessStats();
const ok=stats.reduce((a,x)=>a+x.ok,0),total=stats.reduce((a,x)=>a+x.total,0);
return total?Math.round(ok/total*100):100;
}
function qualityIssues(){
const issues=[];
const seenId=new Set(),seenName=new Set();
SPOTS.forEach(s=>{
const list=[];
if(!/^https?:\/\//.test(s.img||""))list.push("缺照片或照片 URL 無效");
if((s.desc||"").length<10)list.push("缺簡介或簡介太短");
if(!Number.isFinite(s.cost)||s.cost<0||s.cost>200000)list.push("門票數值異常");
if(!Number.isFinite(s.hours)||s.hours<=0||s.hours>12)list.push("停留時數異常");
if(s.pop===null||s.pop<0||s.pop>100)list.push("熱門度未填或超出 0–100");
if(!s.region||s.region==="未分類")list.push("缺地區");
if(!s.theme||s.theme==="未分類")list.push("缺主題");
if(s.transit===null||s.transit<1||s.transit>5)list.push("交通便利度未填或異常");
if(!s.months.length)list.push("缺適合月份");
if(!s.groups.length)list.push("缺適合族群");
if(seenId.has(s.id))list.push("景點 id 重複");
if(seenName.has(s.name))list.push("景點名稱重複");
seenId.add(s.id);seenName.add(s.name);
if(list.length)issues.push({id:s.id,name:s.name,issues:list});
});
return issues;
}
const POP_BUCKETS=[
{id:"p0",label:"0–59",test:s=>s.pop!==null&&s.pop<60},
{id:"p60",label:"60–79",test:s=>s.pop!==null&&s.pop>=60&&s.pop<80},
{id:"p80",label:"80–89",test:s=>s.pop!==null&&s.pop>=80&&s.pop<90},
{id:"p90",label:"90–100",test:s=>s.pop!==null&&s.pop>=90},
{id:"pnull",label:"未填",test:s=>s.pop===null}
];
const adminFilters={region:null,theme:null,pop:null,price:null,missing:null,search:"",status:"all"};
let adminSort={key:"pop",dir:-1};
function adminFilteredSpots(){
const check=FIELD_CHECKS.find(f=>f.key===adminFilters.missing);
let list=SPOTS.filter(s=>
(!adminFilters.region||s.region===adminFilters.region)&&
(!adminFilters.theme||s.theme===adminFilters.theme)&&
(!adminFilters.pop||POP_BUCKETS.some(b=>b.id===adminFilters.pop&&b.test(s)))&&
(!adminFilters.price||BUDGETS.some(b=>b.id===adminFilters.price&&b.test(s)))&&
(!check||!check.test(s))&&
(adminFilters.status==="all"||(adminFilters.status==="published")===s.published)&&
(!adminFilters.search||(s.name+s.ko+s.region+s.theme+s.desc).toLowerCase().includes(adminFilters.search))
);
const k=adminSort.key,dir=adminSort.dir;
list.sort((a,b)=>{
let va=a[k],vb=b[k];
if(k==="status"){va=a.published?1:0;vb=b.published?1:0;}
if(va===null||va===undefined)va=-Infinity;
if(vb===null||vb===undefined)vb=-Infinity;
return (typeof va==="string"?va.localeCompare(vb,"zh-Hant"):va-vb)*dir;
});
return list;
}
function renderAdminKPIs(){
const pub=publishedSpots();
const free=SPOTS.filter(s=>s.cost===0).length;
const inItinerary=Object.values(state.plan).flat().filter(id=>spotById[id]).length;
const kpis=[
["景點總數",SPOTS.length+" 個","上架 "+pub.length+" ・ 下架 "+(SPOTS.length-pub.length)],
["地區數",ALL_REGIONS.length+" 區",ALL_REGIONS.join("、")],
["主題數",ALL_THEMES.length+" 種",ALL_THEMES.join("、")],
["資料完整度",overallCompleteness()+"%",FIELD_CHECKS.length+" 個欄位檢查"],
["免費／付費",free+"／"+(SPOTS.length-free),"免費景點／付費景點"],
["平均熱門度",Math.round(avg(SPOTS.filter(s=>s.pop!==null),s=>s.pop))+" / 100","已填熱門度者"],
["行程已排景點",inItinerary+" 個",state.days+" 天行程"],
["本機編輯次數",adminLog.length+" 次","操作紀錄筆數"]
];
$("#adminKpis").innerHTML=kpis.map(([t,v,sub])=>
`<div class="kpi-card"><span class="kpi-title">${t}</span><strong class="kpi-value">${esc(v)}</strong><span class="kpi-sub">${esc(sub)}</span></div>`).join("");
}
function renderAdminCharts(){
$("#adminChartRegion").innerHTML=barChart(
ALL_REGIONS.map(r=>({key:r,label:r,value:SPOTS.filter(s=>s.region===r).length,active:adminFilters.region===r})),
{dim:"region",attr:"data-admin-chart",colorOf:r=>regionColor(r.key)});
$("#adminChartTheme").innerHTML=barChart(
ALL_THEMES.map(t=>({key:t,label:t,value:SPOTS.filter(s=>s.theme===t).length,active:adminFilters.theme===t})),
{dim:"theme",attr:"data-admin-chart",colorOf:r=>themeColor(r.key)});
$("#adminChartCompleteness").innerHTML=barChart(
completenessStats().map(x=>({key:x.key,label:x.label,value:x.pct,valueLabel:x.pct+"%",active:adminFilters.missing===x.key})),
{dim:"missing",attr:"data-admin-chart",colorOf:r=>r.value===100?"var(--teal)":"var(--coral)"});
$("#adminChartPop").innerHTML=barChart(
POP_BUCKETS.map(b=>({key:b.id,label:b.label,value:SPOTS.filter(b.test).length,active:adminFilters.pop===b.id})),
{dim:"pop",attr:"data-admin-chart",colorOf:()=>"var(--navy)"});
$("#adminChartPrice").innerHTML=barChart(
BUDGETS.map(b=>({key:b.id,label:b.label,value:SPOTS.filter(b.test).length,active:adminFilters.price===b.id})),
{dim:"price",attr:"data-admin-chart",colorOf:()=>"var(--coral)"});
}
function renderAdminQuality(){
const issues=qualityIssues();
$("#adminQuality").innerHTML=issues.length?
`<p class="quality-summary warn">發現 ${issues.length} 個景點有資料問題：</p>
<ul class="quality-list">${issues.map(x=>`<li><strong>${esc(x.name)}</strong>：${esc(x.issues.join("、"))}
<button type="button" class="link-btn" data-admin-edit="${esc(x.id)}">前往編輯</button></li>`).join("")}</ul>`
:`<p class="quality-summary ok">✓ 全部通過：${SPOTS.length} 個景點資料完整，無缺漏或異常。</p>`;
}
function sortMark(key){return adminSort.key===key?(adminSort.dir>0?" ▲":" ▼"):"";}
function renderAdminTable(){
const list=adminFilteredSpots();
const parts=[];
if(adminFilters.region)parts.push("地區："+adminFilters.region);
if(adminFilters.theme)parts.push("主題："+adminFilters.theme);
if(adminFilters.pop)parts.push("熱門度："+(POP_BUCKETS.find(b=>b.id===adminFilters.pop)||{}).label);
if(adminFilters.price)parts.push("門票："+(BUDGETS.find(b=>b.id===adminFilters.price)||{}).label);
if(adminFilters.missing)parts.push("缺欄位："+(FIELD_CHECKS.find(f=>f.key===adminFilters.missing)||{}).label);
if(adminFilters.status!=="all")parts.push("狀態："+(adminFilters.status==="published"?"已上架":"已下架"));
if(adminFilters.search)parts.push("搜尋："+adminFilters.search);
$("#adminActiveFilter").textContent=(parts.length?("目前篩選 — "+parts.join("｜")+"，"):"")+`顯示 ${list.length} / ${SPOTS.length} 個景點`;
const th=(key,label)=>`<th><button type="button" class="th-sort" data-admin-sort="${key}">${label}${sortMark(key)}</button></th>`;
$("#adminTable").innerHTML=`<table class="admin-table"><thead><tr>
<th>照片</th>${th("name","名稱")}${th("region","地區")}${th("theme","主題")}
${th("cost","門票")}${th("hours","時數")}${th("pop","熱門度")}${th("status","狀態")}<th>操作</th>
</tr></thead><tbody>`+
(list.length?list.map(s=>`<tr class="${s.published?"":"row-unpublished"}">
<td><img class="admin-thumb" src="${esc(s.img)}" alt="${esc(s.name)}"></td>
<td><strong>${esc(s.name)}</strong><span class="admin-sub">${esc(s.ko)}${s.hot?" ・ 熱門":""}</span></td>
<td>${esc(s.region)}</td><td>${esc(s.theme)}</td>
<td>${s.cost>0?fmtKRW(s.cost):"免費"}</td>
<td>${Number.isFinite(s.hours)?s.hours+" 小時":"—"}</td>
<td>${s.pop===null?"未填":s.pop}</td>
<td><span class="status-badge ${s.published?"on":"off"}">${s.published?"已上架":"已下架"}</span></td>
<td class="admin-row-actions">
<button type="button" class="btn btn-small btn-outline-dark" data-admin-edit="${esc(s.id)}">編輯</button>
<button type="button" class="btn btn-small ${s.published?"btn-clear":"btn-teal"}" data-admin-toggle="${esc(s.id)}">${s.published?"下架":"上架"}</button>
<button type="button" class="btn btn-small btn-danger" data-admin-delete="${esc(s.id)}">刪除</button>
</td></tr>`).join("")
:`<tr><td colspan="9" class="chart-empty">沒有符合篩選的景點。</td></tr>`)+
`</tbody></table>`;
}
function renderAdminLog(){
$("#adminLog").innerHTML=adminLog.length?adminLog.map(x=>{
const d=new Date(x.time);
const when=isNaN(d)?x.time:d.toLocaleString("zh-TW",{hour12:false});
return `<li><span class="log-time">${esc(when)}</span><span class="log-type">${esc(x.type)}</span>${esc(x.detail)}</li>`;
}).join(""):`<li class="log-empty">尚無操作紀錄。編輯、新增、刪除或上下架景點後會記錄在這裡。</li>`;
}
function renderAdmin(){
renderAdminKPIs(); renderAdminCharts(); renderAdminQuality(); renderAdminTable(); renderAdminLog();
$("#regionList").innerHTML=ALL_REGIONS.map(r=>`<option value="${esc(r)}">`).join("");
$("#themeList").innerHTML=ALL_THEMES.map(t=>`<option value="${esc(t)}">`).join("");
}
/* ---------- 後臺 CRUD / 匯出入 ---------- */
function pruneFilterSets(){
["region","theme"].forEach(dim=>{
filters[dim]=new Set([...filters[dim]].filter(v=>(dim==="region"?REGIONS:THEMES).includes(v)));
});
}
function renderAll(){
refreshDimensions(); pruneFilterSets();
renderFront(); renderDashboard(); renderRoutes(); renderPlanner(); renderAdmin();
}
function applySpotEdit(raw,isNew){
const s=normalizeSpot(raw);
if(!s.name||!s.region||!s.theme)return null;
if(isNew){
if(!s.id)s.id="spot-"+Date.now();
let base=s.id,n=2;
while(spotById[s.id])s.id=base+"-"+(n++);
SPOTS.push(s);
logAction("新增","新增景點「"+s.name+"」（"+s.region+"／"+s.theme+"）");
}else{
const i=SPOTS.findIndex(x=>x.id===s.id);
if(i<0)return null;
SPOTS[i]=s;
logAction("編輯","編輯景點「"+s.name+"」");
}
saveSpots(); renderAll();
return s;
}
function deleteSpot(id){
const s=spotById[id]; if(!s)return false;
if(!confirm(`確定要刪除「${s.name}」嗎？此操作只影響本機資料，匯出發布後才會正式生效。`))return false;
SPOTS=SPOTS.filter(x=>x.id!==id);
Object.keys(state.plan).forEach(d=>state.plan[d]=state.plan[d].filter(x=>x!==id));
saveSpots(); logAction("刪除","刪除景點「"+s.name+"」"); renderAll();
toast(`已刪除「${s.name}」`);
return true;
}
function togglePublished(id){
const s=spotById[id]; if(!s)return false;
s.published=!s.published;
saveSpots(); logAction(s.published?"上架":"下架","「"+s.name+"」"+(s.published?"已上架":"已下架"));
renderAll();
toast(`「${s.name}」已${s.published?"上架":"下架"}`);
return true;
}
function resetSpots(){
if(!confirm("確定要還原為原始 14 個景點嗎？目前本機編輯（新增/修改/刪除）將被清除。"))return false;
SPOTS=cloneSpots(DEFAULT_SPOTS);
saveSpots(); logAction("還原","還原為原始 14 個景點資料"); renderAll();
toast("已還原原始 14 個景點");
return true;
}
function exportData(){
return {site:"korea-trip-planner",version:1,exportedAt:new Date().toISOString(),
count:SPOTS.length,spots:cloneSpots(SPOTS)};
}
function downloadExport(){
const blob=new Blob([JSON.stringify(exportData(),null,2)],{type:"application/json;charset=utf-8"});
const a=document.createElement("a");
a.href=URL.createObjectURL(blob); a.download="korea-spots-export.json"; a.click();
URL.revokeObjectURL(a.href);
logAction("匯出","匯出全部 "+SPOTS.length+" 個景點 JSON"); renderAdmin();
toast("景點資料 JSON 已下載");
}
function importData(data){
const list=Array.isArray(data)?data:(data&&Array.isArray(data.spots)?data.spots:null);
if(!list||!list.length)return 0;
const seen=new Set();
const cleaned=list.map(normalizeSpot).filter(s=>s.name).map(s=>{
if(!s.id)s.id="spot-"+Math.random().toString(36).slice(2,9);
let base=s.id,n=2;
while(seen.has(s.id))s.id=base+"-"+(n++);
seen.add(s.id); return s;
});
if(!cleaned.length)return 0;
SPOTS=cleaned;
saveSpots(); logAction("匯入","匯入 "+cleaned.length+" 個景點，覆蓋本機資料"); renderAll();
return cleaned.length;
}
/* ---------- 後臺編輯表單 ---------- */
let editingId=null;
function openEditor(id){
editingId=id;
const s=id?spotById[id]:null;
$("#adminEditorTitle").textContent=s?("編輯景點："+s.name):"新增景點";
$("#f-id").value=s?s.id:"";
$("#f-name").value=s?s.name:"";
$("#f-ko").value=s?s.ko:"";
$("#f-region").value=s?s.region:"";
$("#f-theme").value=s?s.theme:"";
$("#f-desc").value=s?s.desc:"";
$("#f-cost").value=s?s.cost:"";
$("#f-costLabel").value=s?s.costLabel:"";
$("#f-hours").value=s?s.hours:"";
$("#f-pop").value=s&&s.pop!==null?s.pop:"";
$("#f-env").value=s?s.env:"戶外";
$("#f-transit").value=s&&s.transit!==null?s.transit:"";
$("#f-img").value=s?s.img:"";
$("#f-transport").value=s?s.transport:"";
$("#f-season").value=s?s.season:"";
$("#f-months").value=s?s.months.join(","):"";
$("#f-groups").value=s?s.groups.join(","):"";
$("#f-hot").checked=s?!!s.hot:false;
$("#f-published").checked=s?s.published!==false:true;
$("#adminEditor").hidden=false;
$("#adminEditor").scrollIntoView({behavior:"smooth",block:"start"});
}
function closeEditor(){editingId=null;$("#adminEditor").hidden=true;}
function readEditorSpot(){
const parseList=v=>v.split(/[,，、\s]+/).map(x=>x.trim()).filter(Boolean);
return {
id:$("#f-id").value||undefined,
name:$("#f-name").value.trim(),
ko:$("#f-ko").value.trim(),
region:$("#f-region").value.trim(),
theme:$("#f-theme").value.trim(),
desc:$("#f-desc").value.trim(),
cost:$("#f-cost").value===""?0:Number($("#f-cost").value),
costLabel:$("#f-costLabel").value.trim(),
hours:$("#f-hours").value===""?NaN:Number($("#f-hours").value),
pop:$("#f-pop").value===""?null:Number($("#f-pop").value),
env:$("#f-env").value,
transit:$("#f-transit").value===""?null:Number($("#f-transit").value),
img:$("#f-img").value.trim(),
transport:$("#f-transport").value.trim(),
season:$("#f-season").value.trim(),
months:parseList($("#f-months").value).map(Number),
groups:parseList($("#f-groups").value),
hot:$("#f-hot").checked,
published:$("#f-published").checked
};
}
/* ================= 三檢視路由 ================= */
let currentView="home";
const ANCHOR_VIEW={home:"home",hot:"home","explore-front":"home",routes:"home",planner:"home",tips:"home",
dashboard:"dashboard",explore:"dashboard",admin:"admin"};
function showView(view,anchorId){
currentView=["home","dashboard","admin"].includes(view)?view:"home";
["home","dashboard","admin"].forEach(v=>{
const el=document.getElementById("view-"+v);
if(el)el.hidden=v!==currentView;
});
const links=document.querySelectorAll?document.querySelectorAll("[data-view-link]"):[];
links.forEach(a=>a.classList.toggle("active",a.dataset.viewLink===currentView));
if(anchorId&&anchorId!==currentView){
const target=document.getElementById(anchorId);
if(target&&target.scrollIntoView){target.scrollIntoView({behavior:"smooth",block:"start"});return;}
}
if(typeof window!=="undefined"&&window.scrollTo)window.scrollTo({top:0,behavior:"smooth"});
}
function navigate(view,anchorId){
const hash="#"+(anchorId||view);
if(typeof location!=="undefined"&&location.hash!==hash){location.hash=hash;}
else showView(view,anchorId);
}
function applyHash(){
const raw=(typeof location!=="undefined"?location.hash:"").replace(/^#/,"");
if(!raw){showView("home");return;}
const view=ANCHOR_VIEW[raw];
if(view)showView(view,raw==="home"||raw==="dashboard"||raw==="admin"?null:raw);
else showView("home");
}
/* ---------- 事件 ---------- */
document.addEventListener("click",e=>{
const adminChart=e.target.closest("[data-admin-chart]");
if(adminChart){const[dim,val]=adminChart.dataset.adminChart.split(":");
adminFilters[dim]=adminFilters[dim]===val?null:val;renderAdmin();return;}
const adminEdit=e.target.closest("[data-admin-edit]");
if(adminEdit)return openEditor(adminEdit.dataset.adminEdit);
const adminToggle=e.target.closest("[data-admin-toggle]");
if(adminToggle)return togglePublished(adminToggle.dataset.adminToggle);
const adminDelete=e.target.closest("[data-admin-delete]");
if(adminDelete)return deleteSpot(adminDelete.dataset.adminDelete);
const adminSortBtn=e.target.closest("[data-admin-sort]");
if(adminSortBtn){const key=adminSortBtn.dataset.adminSort;
if(adminSort.key===key)adminSort.dir*=-1;else adminSort={key,dir:key==="name"||key==="region"||key==="theme"?1:-1};
renderAdminTable();return;}
const hotCard=e.target.closest("[data-hot]");
if(hotCard){const s=spotById[hotCard.dataset.hot];
if(s){frontFilters.search=s.name.toLowerCase();$("#frontSearch").value=s.name;renderFrontSpots();}}
const chip=e.target.closest("[data-chip]");
if(chip){const[dim,val]=chip.dataset.chip.split(":");toggleFilter(dim,dim==="month"?+val:val);return;}
const chart=e.target.closest("[data-chart]");
if(chart){const[dim,val]=chart.dataset.chart.split(":");toggleFilter(dim,dim==="month"?+val:val);return;}
const mx=e.target.closest("[data-matrix]");
if(mx){const[r,t]=mx.dataset.matrix.split(":");
if(filters.region.has(r)&&filters.theme.has(t)&&filters.region.size===1&&filters.theme.size===1){
filters.region.delete(r);filters.theme.delete(t);
}else{filters.region=new Set([r]);filters.theme=new Set([t]);}
renderDashboard();return;}
const add=e.target.closest("[data-add]"); if(add) return addSpot(add.dataset.add);
const route=e.target.closest("[data-route]"); if(route) return loadRoute(route.dataset.route);
const mv=e.target.closest("[data-move]");
if(mv){const[d,i,dir]=mv.dataset.move.split(":").map(Number);const list=state.plan[d],j=i+dir;
if(j<0||j>=list.length) return; [list[i],list[j]]=[list[j],list[i]]; renderPlanner(); return;}
const dm=e.target.closest("[data-daymove]");
if(dm){const[d,i,dir]=dm.dataset.daymove.split(":").map(Number);const nd=d+dir;
if(nd<1||nd>state.days){toast(dir<0?"已經是第一天了":"已經是最後一天了");return;}
const[id]=state.plan[d].splice(i,1); state.plan[nd].push(id); renderPlanner(); refreshSpots(); return;}
const rm=e.target.closest("[data-remove]");
if(rm){const[d,i]=rm.dataset.remove.split(":").map(Number);
const[id]=state.plan[d].splice(i,1); renderPlanner(); refreshSpots();
toast(`已移除「${spotById[id]?spotById[id].name:id}」`); return;}
const go=e.target.closest("[data-goto]");
if(go){const id=go.dataset.goto;const el=document.getElementById("spot-"+id);
if(el){el.scrollIntoView({behavior:"smooth",block:"center"});
el.style.outline="3px solid var(--coral)"; setTimeout(()=>el.style.outline="",1800);}}
});
$("#clearFilters").addEventListener("click",clearFilters);
$("#searchInput").addEventListener("input",e=>{filters.search=e.target.value.trim().toLowerCase();renderDashboard();});
$("#sortSelect").addEventListener("change",e=>{filters.sort=e.target.value;refreshSpots();});
$("#daysSelect").addEventListener("change",e=>{
const n=+e.target.value;
const removed=Object.entries(state.plan).filter(([d])=>+d>n).reduce((a,[,l])=>a+l.length,0);
if(removed &&!confirm(`改成 ${n} 天會移除第 ${n+1} 天之後的 ${removed} 個景點，確定嗎？`)){
e.target.value=state.days; return;}
state.days=n; renderPlanner(); refreshSpots();
});
$("#clearBtn").addEventListener("click",()=>{
if(!Object.values(state.plan).some(l=>l.length)){toast("行程已經是空的");return;}
if(!confirm("確定要清空全部行程嗎？")) return;
Object.keys(state.plan).forEach(d=>state.plan[d]=[]);
renderPlanner(); refreshSpots(); toast("行程已清空");
});
$("#exportBtn").addEventListener("click",exportText);
$("#printBtn").addEventListener("click",()=>window.print());
/* ---------- 前台篩選事件 ---------- */
$("#frontRegion").addEventListener("change",e=>{frontFilters.region=e.target.value;renderFrontSpots();});
$("#frontTheme").addEventListener("change",e=>{frontFilters.theme=e.target.value;renderFrontSpots();});
$("#frontSearch").addEventListener("input",e=>{frontFilters.search=e.target.value.trim().toLowerCase();renderFrontSpots();});
$("#frontSort").addEventListener("change",e=>{frontFilters.sort=e.target.value;renderFrontSpots();});
/* ---------- 後臺事件 ---------- */
$("#adminSearch").addEventListener("input",e=>{adminFilters.search=e.target.value.trim().toLowerCase();renderAdminTable();});
$("#adminStatus").addEventListener("change",e=>{adminFilters.status=e.target.value;renderAdminTable();});
$("#adminClearFilter").addEventListener("click",()=>{
adminFilters.region=adminFilters.theme=adminFilters.pop=adminFilters.price=adminFilters.missing=null;
adminFilters.search="";adminFilters.status="all";
$("#adminSearch").value="";$("#adminStatus").value="all";renderAdmin();});
$("#adminNewBtn").addEventListener("click",()=>openEditor(null));
$("#adminExportBtn").addEventListener("click",downloadExport);
$("#adminResetBtn").addEventListener("click",()=>{closeEditor();resetSpots();});
$("#adminImportBtn").addEventListener("click",()=>$("#adminImportFile").click());
$("#adminImportFile").addEventListener("change",e=>{
const file=e.target.files&&e.target.files[0]; e.target.value="";
if(!file)return;
const reader=new FileReader();
reader.onload=()=>{
try{
const data=JSON.parse(reader.result);
const list=Array.isArray(data)?data:(data&&data.spots);
if(!Array.isArray(list)||!list.length){toast("匯入失敗：找不到景點資料");return;}
if(!confirm(`匯入 ${list.length} 個景點將覆蓋目前本機資料，確定嗎？`))return;
const n=importData(data);
toast(n?`已匯入 ${n} 個景點`:"匯入失敗：資料格式不正確");
}catch(err){toast("匯入失敗：JSON 格式錯誤");}
};
reader.readAsText(file);
});
$("#adminClearLog").addEventListener("click",()=>{
if(!adminLog.length){toast("操作紀錄已經是空的");return;}
if(!confirm("確定要清除全部操作紀錄嗎？"))return;
adminLog=[];try{localStorage.removeItem(LOG_KEY);}catch(e){}
renderAdmin();toast("操作紀錄已清除");});
$("#adminEditorCancel").addEventListener("click",closeEditor);
$("#adminEditorCancel2").addEventListener("click",closeEditor);
$("#adminForm").addEventListener("submit",e=>{
e.preventDefault();
const raw=readEditorSpot();
if(!raw.name||!raw.region||!raw.theme){toast("請填寫景點名稱、地區與主題");return;}
const saved=applySpotEdit(raw,!editingId);
if(saved){closeEditor();toast(`已儲存「${saved.name}」，前台與分析儀表板已同步更新`);}
});
/* ---------- 初始化 ---------- */
ensureDays();
renderAll();
applyHash();
if(typeof window!=="undefined"&&window.addEventListener)window.addEventListener("hashchange",applyHash);
