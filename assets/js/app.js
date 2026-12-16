"use strict";
/* 韓國漫遊 Korea Trip Planner — 景點資料與行程規劃器
   照片：Wikimedia Commons 自由授權真實照片（遠端 URL），授權詳見 CREDITS.md */
const SPOTS = [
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
const spotById = Object.fromEntries(SPOTS.map(s=>[s.id,s]));
const $ = sel => document.querySelector(sel);
const fmtKRW = n => "₩" + n.toLocaleString("ko-KR");
const STORAGE_KEY = "koreaTripPlanner.v1";
let state = loadState();
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){ const s = JSON.parse(raw); if(s && s.days && s.plan) return s; }
  }catch(e){}
  return {days:3, plan:{1:[],2:[],3:[]}};
}
function saveState(){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){} }
function ensureDays(){
  for(let d=1; d<=state.days; d++) if(!Array.isArray(state.plan[d])) state.plan[d]=[];
  Object.keys(state.plan).forEach(d=>{ if(+d>state.days) delete state.plan[d]; });
}
let toastTimer=null;
function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("show"),2600);
}
/* ---------- 熱門景點 ---------- */
function renderHot(){
  $("#hotGrid").innerHTML = SPOTS.filter(s=>s.hot).slice(0,6).map(s=>`
    <a class="hot-card" href="#explore" data-goto="${s.id}">
      <span class="hot-badge">${s.region} ・ ${s.theme}</span>
      <img src="${s.img}" alt="${s.name}真實照片" loading="lazy">
      <div class="hot-info"><h3>${s.name} <small>${s.ko}</small></h3><p>${s.desc}</p></div>
    </a>`).join("");
}
/* ---------- 篩選與景點卡 ---------- */
function initFilters(){
  const regions=[...new Set(SPOTS.map(s=>s.region))];
  const themes=[...new Set(SPOTS.map(s=>s.theme))];
  $("#regionFilter").innerHTML='<option value="">全部地區</option>'+regions.map(r=>`<option>${r}</option>`).join("");
  $("#themeFilter").innerHTML='<option value="">全部主題</option>'+themes.map(t=>`<option>${t}</option>`).join("");
  ["regionFilter","themeFilter"].forEach(id=>$("#"+id).addEventListener("change",renderSpots));
  $("#searchInput").addEventListener("input",renderSpots);
}
function inPlan(id){ return Object.values(state.plan).some(list=>list.includes(id)); }
function renderSpots(){
  const region=$("#regionFilter").value, theme=$("#themeFilter").value;
  const q=$("#searchInput").value.trim().toLowerCase();
  const list=SPOTS.filter(s=>
    (!region||s.region===region)&&(!theme||s.theme===theme)&&
    (!q||(s.name+s.ko+s.region+s.theme+s.desc).toLowerCase().includes(q)));
  $("#resultCount").textContent=`共 ${list.length} 個景點`+(region||theme||q?"（已套用篩選）":"");
  $("#emptyState").hidden=list.length>0;
  $("#spotGrid").innerHTML=list.map(s=>`
    <article class="spot-card" id="spot-${s.id}">
      <div class="photo"><img src="${s.img}" alt="${s.name}真實照片" loading="lazy">
        <div class="spot-tags"><span>${s.region}</span><span>${s.theme}</span></div></div>
      <div class="spot-body">
        <h3>${s.name}<span class="ko">${s.ko}</span></h3>
        <p class="spot-desc">${s.desc}</p>
        <dl class="spot-meta">
          <div><dt>建議停留</dt><dd>約 ${s.hours} 小時</dd></div>
          <div><dt>最佳季節</dt><dd>${s.season}</dd></div>
          <div style="grid-column:1/-1"><dt>交通方式</dt><dd>${s.transport}</dd></div>
        </dl>
        <div class="spot-foot">
          <div class="spot-price">${s.cost?fmtKRW(s.cost):"免費"}<small>${s.costLabel}，僅供參考</small></div>
          <button class="btn btn-primary btn-small ${inPlan(s.id)?"btn-added":""}" data-add="${s.id}">${inPlan(s.id)?"✓ 已加入":"＋ 加入行程"}</button>
        </div>
      </div>
    </article>`).join("");
}
/* ---------- 推薦路線 ---------- */
function renderRoutes(){
  $("#routeGrid").innerHTML=ROUTES.map(r=>`
    <article class="route-card">
      <div class="photo"><img src="${r.img}" alt="${r.title}" loading="lazy"></div>
      <div class="route-body">
        <span class="route-days">${r.days} 天路線</span>
        <h3>${r.title}</h3><p>${r.desc}</p>
        <ul class="route-list">${r.plan.map((day,i)=>`<li>第 ${i+1} 天：${day.map(id=>spotById[id].name).join(" → ")}</li>`).join("")}</ul>
        <button class="btn btn-primary" data-route="${r.id}">一鍵載入這條路線</button>
      </div>
    </article>`).join("");
}
/* ---------- 行程規劃器 ---------- */
function renderDayOptions(){
  $("#daysSelect").innerHTML=Array.from({length:10},(_,i)=>`<option value="${i+1}" ${state.days===i+1?"selected":""}>${i+1} 天</option>`).join("");
  const cur=$("#targetDay").value;
  $("#targetDay").innerHTML=Array.from({length:state.days},(_,i)=>`<option value="${i+1}">第 ${i+1} 天</option>`).join("");
  if(cur && +cur<=state.days) $("#targetDay").value=cur;
}
function dayStats(list){
  return {count:list.length,
    hours:list.reduce((a,id)=>a+spotById[id].hours,0),
    cost:list.reduce((a,id)=>a+spotById[id].cost,0)};
}
function renderPlanner(){
  ensureDays(); renderDayOptions();
  let totalCost=0,totalCount=0;
  $("#daysGrid").innerHTML=Array.from({length:state.days},(_,i)=>{
    const d=i+1,list=state.plan[d],st=dayStats(list);
    totalCost+=st.cost; totalCount+=st.count;
    const items=list.map((id,idx)=>{const s=spotById[id];return `
      <li class="day-item">
        <img src="${s.img}" alt="${s.name}">
        <div class="info"><div class="name">${idx+1}. ${s.name}</div>
        <div class="sub">${s.region} ・ 約 ${s.hours} 小時 ・ ${s.cost?fmtKRW(s.cost):"免費"}</div></div>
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
  saveState();
}
function addSpot(id){
  const day=+($("#targetDay").value||1);
  if(state.plan[day].includes(id)){ toast(`「${spotById[id].name}」已經在第 ${day} 天了`); return; }
  state.plan[day].push(id);
  renderPlanner(); renderSpots();
  toast(`已把「${spotById[id].name}」加入第 ${day} 天`);
}
function loadRoute(routeId){
  const r=ROUTES.find(x=>x.id===routeId); if(!r) return;
  const hasItems=Object.values(state.plan).some(l=>l.length);
  if(hasItems && !confirm(`載入「${r.title}」會取代目前的行程，確定嗎？`)) return;
  state={days:r.days,plan:{}};
  r.plan.forEach((day,i)=>state.plan[i+1]=[...day]);
  renderPlanner(); renderSpots();
  document.getElementById("planner").scrollIntoView({behavior:"smooth"});
  toast(`已載入「${r.title}」，可以再依你的步調調整`);
}
function exportText(){
  const lines=[`我的韓國行程（${state.days} 天）`,"=".repeat(28),""];
  let total=0;
  for(let d=1;d<=state.days;d++){
    const list=state.plan[d],st=dayStats(list); total+=st.cost;
    lines.push(`【第 ${d} 天】${st.count} 個景點，約 ${st.hours} 小時，門票估計 ${fmtKRW(st.cost)}`);
    if(!list.length) lines.push("  （尚未安排）");
    list.forEach((id,i)=>{const s=spotById[id];
      lines.push(`  ${i+1}. ${s.name}（${s.ko}）— ${s.region}，約 ${s.hours} 小時，${s.costLabel}`);
      lines.push(`     交通：${s.transport}`);});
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
/* ---------- 事件 ---------- */
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]"); if(add) return addSpot(add.dataset.add);
  const route=e.target.closest("[data-route]"); if(route) return loadRoute(route.dataset.route);
  const mv=e.target.closest("[data-move]");
  if(mv){const[d,i,dir]=mv.dataset.move.split(":").map(Number);const list=state.plan[d],j=i+dir;
    if(j<0||j>=list.length) return; [list[i],list[j]]=[list[j],list[i]]; renderPlanner(); return;}
  const dm=e.target.closest("[data-daymove]");
  if(dm){const[d,i,dir]=dm.dataset.daymove.split(":").map(Number);const nd=d+dir;
    if(nd<1||nd>state.days){toast(dir<0?"已經是第一天了":"已經是最後一天了");return;}
    const[id]=state.plan[d].splice(i,1); state.plan[nd].push(id); renderPlanner(); renderSpots(); return;}
  const rm=e.target.closest("[data-remove]");
  if(rm){const[d,i]=rm.dataset.remove.split(":").map(Number);
    const[id]=state.plan[d].splice(i,1); renderPlanner(); renderSpots();
    toast(`已移除「${spotById[id].name}」`); return;}
  const go=e.target.closest("[data-goto]");
  if(go){const id=go.dataset.goto;
    setTimeout(()=>{const el=document.getElementById("spot-"+id);
      if(el){el.scrollIntoView({behavior:"smooth",block:"center"});
        el.style.outline="3px solid var(--coral)"; setTimeout(()=>el.style.outline="",1800);}},50);}
});
$("#daysSelect").addEventListener("change",e=>{
  const n=+e.target.value;
  const removed=Object.entries(state.plan).filter(([d])=>+d>n).reduce((a,[,l])=>a+l.length,0);
  if(removed && !confirm(`改成 ${n} 天會移除第 ${n+1} 天之後的 ${removed} 個景點，確定嗎？`)){
    e.target.value=state.days; return;}
  state.days=n; renderPlanner(); renderSpots();
});
$("#clearBtn").addEventListener("click",()=>{
  if(!Object.values(state.plan).some(l=>l.length)){toast("行程已經是空的");return;}
  if(!confirm("確定要清空全部行程嗎？")) return;
  Object.keys(state.plan).forEach(d=>state.plan[d]=[]);
  renderPlanner(); renderSpots(); toast("行程已清空");
});
$("#exportBtn").addEventListener("click",exportText);
$("#printBtn").addEventListener("click",()=>window.print());
/* ---------- 初始化 ---------- */
ensureDays();
renderHot(); initFilters(); renderSpots(); renderRoutes(); renderPlanner();
