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
 ,{id:"changdeokgung",name:"昌德宮與後苑",ko:"창덕궁",region:"首爾",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Biwon_Huwon_of_Changdeokgung.jpg/1280px-Biwon_Huwon_of_Changdeokgung.jpg",hours:3,cost:8000,costLabel:"宮殿＋後苑約 ₩8,000",transport:"地鐵3號線安國站3號出口",season:"春秋最佳",hot:true,desc:"世界遺產古宮，後苑（秘苑）亭台池塘與自然山勢相融，是首爾五大宮中最具韓國庭園之美的一座。"}
 ,{id:"gwangjang",name:"廣藏市場",ko:"광장시장",region:"首爾",theme:"購物美食",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Gwangjang_Market%2C_Seoul_02.jpg/1280px-Gwangjang_Market%2C_Seoul_02.jpg",hours:2,cost:0,costLabel:"免費逛市場（餐飲另計）",transport:"地鐵1號線鐘路5街站8號出口",season:"四季皆宜",hot:true,desc:"首爾最古老的傳統市場之一，綠豆煎餅、麻藥飯捲、生拌牛肉排隊名店雲集，吃貨必朝聖。"}
 ,{id:"starfield",name:"星空圖書館 COEX",ko:"별마당도서관",region:"首爾",theme:"文化藝術",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Seoul%2C_Gangnam_District%2C_COEX_Mall%2C_Starfield_Library.jpg/1280px-Seoul%2C_Gangnam_District%2C_COEX_Mall%2C_Starfield_Library.jpg",hours:1.5,cost:0,costLabel:"免費參觀",transport:"地鐵2號線三成站或9號線奉恩寺站",season:"四季皆宜，雨天首選",hot:false,desc:"江南 COEX Mall 中央的巨型書牆圖書館，13 公尺高書架超壯觀，是首爾最熱門的室內打卡點之一。"}
 ,{id:"yeouido",name:"汝矣島漢江公園",ko:"여의도한강공원",region:"首爾",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Yeouido2025.jpg/1280px-Yeouido2025.jpg",hours:2.5,cost:0,costLabel:"免費（租借腳踏車另計）",transport:"地鐵5號線汝矣渡口站",season:"春櫻秋野餐",hot:false,desc:"漢江邊的城市綠洲，春天櫻花大道、秋天野餐與夕陽，體驗首爾人最道地的週末生活。"}
 ,{id:"jagalchi",name:"札嘎其市場",ko:"자갈치시장",region:"釜山",theme:"購物美食",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Jagalchi_Market_02.jpg/1280px-Jagalchi_Market_02.jpg",hours:2,cost:0,costLabel:"免費逛市場（餐飲另計）",transport:"地鐵1號線札嘎其站10號出口",season:"四季皆宜",hot:false,desc:"韓國最大海鮮市場，現撈海鮮現點現做，帝王蟹、生魚片與海鮮湯一次滿足，港都豪邁吃法。"}
 ,{id:"taejongdae",name:"太宗台",ko:"태종대",region:"釜山",theme:"自然風光",img:"https://upload.wikimedia.org/wikipedia/commons/4/47/Korea-Busan-Taejongdae-03.jpg",hours:2.5,cost:0,costLabel:"免費（遊園列車另計）",transport:"釜山站搭公車約40分鐘",season:"春秋最佳",hot:false,desc:"影島南端海蝕懸崖公園，松林、燈塔與開闊海景，天氣好時還能遠眺日本對馬島。"}
 ,{id:"songdo-skywalk",name:"松島天空步道與海上纜車",ko:"송도구름산책로",region:"釜山",theme:"城市夜景",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Songdo_Cloud_Trails_Skywalk_Songdo_Beach_Busan_%2830809005967%29.jpg/1280px-Songdo_Cloud_Trails_Skywalk_Songdo_Beach_Busan_%2830809005967%29.jpg",hours:2,cost:17000,costLabel:"海上纜車約 ₩17,000",transport:"地鐵1號線南浦站轉公車或計程車",season:"春秋最佳，夕陽最美",hot:false,desc:"沿著海岸延伸的雲端散步路，搭海上纜車橫越松島海灣，腳下是碧藍大海與彩色消波塊。"}
 ,{id:"huinnyeoul",name:"白淺灘文化村",ko:"흰여울문화마을",region:"釜山",theme:"文化藝術",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%A7%88%EC%9D%84.jpg/1280px-%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%A7%88%EC%9D%84.jpg",hours:2,cost:0,costLabel:"免費參觀",transport:"地鐵1號線南浦站轉公車至影島",season:"春秋最佳，黃昏最美",hot:false,desc:"依山面海的白色小村，沿海步道與文青咖啡廳林立，被稱為釜山的聖托里尼，電影取景熱點。"}
 ,{id:"hallasan",name:"漢拏山國立公園",ko:"한라산",region:"濟州",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Wooden_staircase_along_Yeongsil_Trail_with_the_mountains_of_Hallasan_Park_Jeju_Island_South_Korea.jpg/1280px-Wooden_staircase_along_Yeongsil_Trail_with_the_mountains_of_Hallasan_Park_Jeju_Island_South_Korea.jpg",hours:6,cost:0,costLabel:"免費（部分登頂路線需預約）",transport:"濟州市區搭公車至登山口",season:"春杜鵑秋楓冬雪",hot:true,desc:"韓國最高峰，海拔 1,947 公尺火山，靈室、御里牧步道四季景色分明，是濟州島的精神象徵。"}
 ,{id:"udo",name:"牛島",ko:"우도",region:"濟州",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Udo%2C_Jeju_Province%2C_South_Korea_07.jpg/1280px-Udo%2C_Jeju_Province%2C_South_Korea_07.jpg",hours:4,cost:10000,costLabel:"渡輪來回約 ₩10,000",transport:"城山港搭渡輪約15分鐘",season:"春夏秋最佳",hot:false,desc:"濟州東邊的珊瑚小島，騎電動車環島看燈塔、珊瑚沙灘與花生冰淇淋，慢活半日遊首選。"}
 ,{id:"hyeopjae",name:"挾才海水浴場",ko:"협재해수욕장",region:"濟州",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Hyeopjae.jpg/1280px-Hyeopjae.jpg",hours:2.5,cost:0,costLabel:"免費（陽傘租借另計）",transport:"濟州市外巴士或自駕約50分鐘",season:"夏季玩水、夕陽全年",hot:false,desc:"濟州西岸翡翠色海水與白色沙灘，對望飛揚島，夕陽沉入海平面的畫面被譽為濟州最美。"}
 ,{id:"daereungwon",name:"大陵苑古墳群",ko:"대릉원",region:"慶州",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Trees_surrounded_by_grassy_tumuli_at_sunset_in_Daereungwon_Tomb_Complex_of_Gyeongju_in_South_Korea.jpg/1280px-Trees_surrounded_by_grassy_tumuli_at_sunset_in_Daereungwon_Tomb_Complex_of_Gyeongju_in_South_Korea.jpg",hours:1.5,cost:3000,costLabel:"門票約 ₩3,000",transport:"慶州高速巴士站步行約15分鐘",season:"春秋最佳",hot:false,desc:"新羅王族的草丘古墳群，天馬塚出土金冠，綠色山丘與古樹構成慶州最標誌性的風景。"}
 ,{id:"donggung",name:"東宮與月池",ko:"동궁과월지",region:"慶州",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Water_reflection_of_Donggung_Palace_in_Wolji_Pond_at_blue_hour_in_Gyeongju_South_Korea.jpg/1280px-Water_reflection_of_Donggung_Palace_in_Wolji_Pond_at_blue_hour_in_Gyeongju_South_Korea.jpg",hours:1.5,cost:3000,costLabel:"門票約 ₩3,000",transport:"慶州市區公車或計程車約10分鐘",season:"四季皆宜，夜景必看",hot:true,desc:"新羅太子宮殿遺址，夜晚燈光倒映月池水面，是韓國夜景攝影的代表作，務必黃昏入場。"}
 ,{id:"nami",name:"南怡島",ko:"남이섬",region:"江原道",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Winter_Sonata_Nami_Island.jpg/1280px-Winter_Sonata_Nami_Island.jpg",hours:4,cost:16000,costLabel:"入島船票約 ₩16,000",transport:"ITX至加平站轉公車至渡口",season:"四季皆美，秋冬最浪漫",hot:true,desc:"《冬季戀歌》拍攝地，水杉大道與銀杏林四季換裝，是首爾近郊最受歡迎的一日遊島嶼。"}
 ,{id:"seoraksan",name:"雪嶽山國立公園",ko:"설악산",region:"江原道",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Dinosaur_Ridge_of_Seoraksan.jpg/1280px-Dinosaur_Ridge_of_Seoraksan.jpg",hours:5,cost:0,costLabel:"免費（纜車另計約 ₩15,000）",transport:"首爾高速巴士至束草約2.5小時",season:"秋楓最盛、冬雪壯觀",hot:false,desc:"韓國最壯麗的山岳，奇岩峭壁與楓紅溪谷，搭權金城纜車輕鬆登高，秋天人潮洶湧請早出發。"}
 ,{id:"suncheonman",name:"順天灣濕地",ko:"순천만습지",region:"全羅南道",theme:"自然風光",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/%EC%88%9C%EC%B2%9C%EB%A7%8C%EC%8A%B5%EC%A7%80.jpg/1280px-%EC%88%9C%EC%B2%9C%EB%A7%8C%EC%8A%B5%EC%A7%80.jpg",hours:3,cost:8000,costLabel:"門票約 ₩8,000",transport:"順天站搭公車約30分鐘",season:"秋蘆葦金黃最美",hot:false,desc:"世界五大沿岸濕地之一，廣闊蘆葦原與 S 形水道，龍山展望台的夕陽是韓國攝影師的聖地。"}
 ,{id:"everland",name:"愛寶樂園",ko:"에버랜드",region:"京畿道",theme:"主題樂園",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/T_Express_Everland_Resort.jpg/1280px-T_Express_Everland_Resort.jpg",hours:7,cost:62000,costLabel:"一日券約 ₩62,000（依日期浮動）",transport:"江南站搭5002巴士或地鐵愛寶線",season:"春鬱金香秋萬聖冬燈節",hot:true,desc:"韓國最大主題樂園，木造雲霄飛車 T Express、野生動物園與四季花園，親子與情侶整天玩不完。"}
 ,{id:"gongsanseong",name:"公州公山城",ko:"공산성",region:"忠清南道",theme:"歷史古蹟",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/%EA%B3%B5%EC%82%B0%EC%84%B1%EC%9D%98_%EA%B0%80%EC%9D%84_%ED%95%98%EB%8A%98.jpg/1280px-%EA%B3%B5%EC%82%B1%EC%84%B1%EC%9D%98_%EA%B0%80%EC%9D%84_%ED%95%98%EB%8A%98.jpg",hours:2,cost:3000,costLabel:"門票約 ₩3,000",transport:"公州綜合巴士站搭公車或計程車",season:"春秋最佳",hot:false,desc:"百濟熊津時期的王城，沿錦江而建的城牆步道清幽，世界遺產百濟歷史遺跡地區的核心景點。"}

];
const ROUTES = [
 {id:"route3",days:3,title:"首爾經典 3 天",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg/1280px-Front_view_of_the_Imperial_Throne_Hall_Geunjeongjeon_at_Gyeongbokgung_Palace_with_blue_sky_in_Seoul.jpg",desc:"第一次去韓國的精華版：古宮、老街、夜景與購物一次到位，住明洞或弘大最方便。",audience:"第一次訪韓、長輩同行",budget:"門票約 ₩24,000／人",dayNotes:["古宮與韓屋老街，穿韓服拍照","購物商圈＋首爾塔夜景","弘大文青街區與機場巴士返程"],
  plan:[["gyeongbokgung","bukchon","insadong"],["myeongdong","dongdaemun","namsan-tower"],["hongdae"]]},
 {id:"route5",days:5,title:"首爾＋釜山 5 天",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Haeundae_Beach_in_Busan.jpg/1280px-Haeundae_Beach_in_Busan.jpg",desc:"KTX 南下釜山看海，城市與海岸雙享受，是台灣旅客回訪率最高的組合。",audience:"情侶、朋友小旅行",budget:"門票約 ₩26,000／人（不含 KTX）",dayNotes:["首爾古宮與明洞","仁寺洞、DDP 與首爾塔","弘大逛街，傍晚 KTX 南下釜山","海雲台與甘川洞文化村","松島散步後返程"],
  plan:[["gyeongbokgung","bukchon","myeongdong"],["insadong","dongdaemun","namsan-tower"],["hongdae"],["haeundae","gamcheon"],["songdo"]]},
 {id:"route7",days:7,title:"韓國全覽 7 天",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Seongsan_Ilchulbong_from_the_air.jpg/1280px-Seongsan_Ilchulbong_from_the_air.jpg",desc:"首爾、慶州千年古都再飛濟州火山島，歷史、城市與自然一次集滿，適合長假深度遊。",audience:"長假深度遊、歷史愛好者",budget:"門票約 ₩32,000／人（不含國內線）",dayNotes:["首爾古宮老街","明洞購物與夜景","水原華城一日遊","慶州佛國寺千年古都","釜山海岸與彩色村","全州韓屋與拌飯","飛濟州登城山日出峰"],
  plan:[["gyeongbokgung","bukchon","insadong"],["myeongdong","namsan-tower"],["suwon-hwaseong","hongdae"],["bulguksa"],["haeundae","gamcheon"],["jeonju-hanok"],["seongsan"]]}
 ,{id:"route-busan2",days:2,title:"釜山海港 2 日",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Gamcheon_Culture_Village.jpg/1280px-Gamcheon_Culture_Village.jpg",desc:"週末快閃釜山：彩色村、海鮮市場與海岸纜車，港都風情一次打包。",audience:"週末快閃、美食愛好者",budget:"門票約 ₩19,000／人",dayNotes:["甘川洞彩色村、札嘎其海鮮午餐、松島纜車夕陽","海雲台日出散步、白淺灘咖啡廳、太宗台海蝕崖"],
  plan:[["gamcheon","jagalchi","songdo-skywalk"],["haeundae","huinnyeoul","taejongdae"]]}
 ,{id:"route-jeju3",days:3,title:"濟州環島 3 日",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Wooden_staircase_along_Yeongsil_Trail_with_the_mountains_of_Hallasan_Park_Jeju_Island_South_Korea.jpg/1280px-Wooden_staircase_along_Yeongsil_Trail_with_the_mountains_of_Hallasan_Park_Jeju_Island_South_Korea.jpg",desc:"火山島東西岸全覽：漢拏山步道、牛島騎行與西岸夕陽，自駕最方便。",audience:"自駕旅客、自然愛好者",budget:"門票與船票約 ₩20,000／人",dayNotes:["漢拏山靈室步道、挾才海灘夕陽","城山日出峰看日出、牛島環島騎行","濟州市區採買柑橘伴手禮返程"],
  plan:[["hallasan","hyeopjae"],["seongsan","udo"],["seongsan"]]}
 ,{id:"route-history",days:4,title:"歷史文化之旅 4 日",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Water_reflection_of_Donggung_Palace_in_Wolji_Pond_at_blue_hour_in_Gyeongju_South_Korea.jpg/1280px-Water_reflection_of_Donggung_Palace_in_Wolji_Pond_at_blue_hour_in_Gyeongju_South_Korea.jpg",desc:"從朝鮮古宮到新羅千年古都，再走百濟王城，韓國三國歷史一次讀完。",audience:"歷史愛好者、長輩",budget:"門票約 ₩23,000／人",dayNotes:["景福宮、昌德宮後苑、北村韓屋","水原華城城牆散步","慶州佛國寺、大陵苑、東宮與月池夜景","公州公山城百濟王城"],
  plan:[["gyeongbokgung","changdeokgung","bukchon"],["suwon-hwaseong"],["bulguksa","daereungwon","donggung"],["gongsanseong"]]}
 ,{id:"route-food",days:3,title:"美食吃貨路線 3 日",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Gwangjang_Market%2C_Seoul_02.jpg/1280px-Gwangjang_Market%2C_Seoul_02.jpg",desc:"市場、小吃與名店巡禮：廣藏市場、明洞、弘大到全州拌飯，胃容量請先擴充。",audience:"吃貨、朋友揪團",budget:"餐飲每日約 ₩60,000–100,000／人",dayNotes:["廣藏市場綠豆煎餅、明洞小吃與烤肉","弘大烤肉與延南洞甜點","全州拌飯與豆芽湯飯、韓屋街小吃"],
  plan:[["gwangjang","myeongdong"],["hongdae"],["jeonju-hanok"]]}
 ,{id:"route-family",days:4,title:"親子同樂 4 日",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/T_Express_Everland_Resort.jpg/1280px-T_Express_Everland_Resort.jpg",desc:"樂園、漢江野餐與海灘，步調放慢、設施友善，帶孩子也能輕鬆玩。",audience:"親子家庭",budget:"門票約 ₩90,000／人（含樂園）",dayNotes:["愛寶樂園整天玩好玩滿","汝矣島漢江野餐、星空圖書館","南怡島小火車與水杉大道","明洞採買與首爾塔夜景"],
  plan:[["everland"],["yeouido","starfield"],["nami"],["myeongdong","namsan-tower"]]}
 ,{id:"route-shopping",days:3,title:"購物血拼 3 日",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Myeongdong_at_night.jpg/1280px-Myeongdong_at_night.jpg",desc:"美妝、服飾、文創與免稅店全攻略，行李箱記得預留一半空間。",audience:"購物愛好者、閨蜜旅行",budget:"購物預算自訂，記得辦退稅",dayNotes:["明洞美妝旗艦店、樂天免稅店","弘大獨立小店、延南洞文創","東大門設計廣場、廣藏市場棉被與伴手禮"],
  plan:[["myeongdong"],["hongdae"],["dongdaemun","gwangjang"]]}
 ,{id:"route-season",days:4,title:"賞櫻／賞楓季節限定 4 日",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Winter_Sonata_Nami_Island.jpg/1280px-Winter_Sonata_Nami_Island.jpg",desc:"春天追櫻、秋天追楓：汝矣島櫻花大道、南怡島與雪嶽山楓紅，季節對了美到犯規。",audience:"攝影愛好者、情侶",budget:"門票約 ₩31,000／人",dayNotes:["汝矣島櫻花大道／秋日漢江野餐","昌德宮後苑四季庭園","南怡島水杉與銀杏大道","雪嶽山楓紅或冬雪奇岩"],
  plan:[["yeouido"],["changdeokgung","bukchon"],["nami"],["seoraksan"]]}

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
,"changdeokgung":{pop:91,months:[3,4,5,9,10,11],env:"戶外",groups:["長輩","情侶","親子"],transit:4}
,"gwangjang":{pop:90,months:[1,2,3,4,5,6,7,8,9,10,11,12],env:"混合",groups:["背包客","情侶","長輩"],transit:5}
,"starfield":{pop:86,months:[1,2,3,4,5,6,7,8,9,10,11,12],env:"室內",groups:["情侶","背包客","親子"],transit:4}
,"yeouido":{pop:84,months:[3,4,5,9,10],env:"戶外",groups:["情侶","親子","背包客"],transit:4}
,"jagalchi":{pop:85,months:[1,2,3,4,5,6,7,8,9,10,11,12],env:"混合",groups:["長輩","背包客","情侶"],transit:4}
,"taejongdae":{pop:76,months:[4,5,9,10],env:"戶外",groups:["長輩","背包客","情侶"],transit:2}
,"songdo-skywalk":{pop:83,months:[4,5,6,9,10],env:"戶外",groups:["情侶","親子"],transit:3}
,"huinnyeoul":{pop:81,months:[4,5,9,10,11],env:"戶外",groups:["情侶","背包客"],transit:2}
,"hallasan":{pop:92,months:[4,5,10,11,12,1,2],env:"戶外",groups:["背包客","情侶"],transit:2}
,"udo":{pop:84,months:[4,5,6,9,10],env:"戶外",groups:["情侶","親子","背包客"],transit:2}
,"hyeopjae":{pop:87,months:[6,7,8,9],env:"戶外",groups:["親子","情侶","背包客"],transit:2}
,"daereungwon":{pop:80,months:[3,4,5,10,11],env:"戶外",groups:["長輩","親子","背包客"],transit:3}
,"donggung":{pop:89,months:[3,4,5,9,10,11],env:"戶外",groups:["情侶","親子","長輩"],transit:3}
,"nami":{pop:93,months:[4,5,10,11,12,1],env:"戶外",groups:["情侶","親子","長輩"],transit:3}
,"seoraksan":{pop:88,months:[5,10,11,12,1,2],env:"戶外",groups:["背包客","長輩"],transit:2}
,"suncheonman":{pop:79,months:[9,10,11],env:"戶外",groups:["背包客","情侶","長輩"],transit:2}
,"everland":{pop:94,months:[4,5,9,10,11,12],env:"混合",groups:["親子","情侶"],transit:3}
,"gongsanseong":{pop:70,months:[4,5,9,10],env:"戶外",groups:["長輩","背包客"],transit:2}

};
/* ---------- 景點詳情擴充（故事、亮點、撇步、周邊美食等） ---------- */
const DETAILS = {
"gyeongbokgung":{story:"1395 年由朝鮮太祖李成桂興建，是朝鮮王朝的正宮（法宮），歷經壬辰倭亂焚毀與日治時期拆除，1990 年代起大規模復原，今日的勤政殿與光化門重現五百年前的王城氣象。",highlights:["光化門守門將換崗儀式（每日上午、下午各一場）","勤政殿與慶會樓池畔倒影","穿韓服免費入場，宮牆外拍照超上相","國立古宮博物館與民俗博物館免費參觀"],tips:"週二休館；韓服租借店集中在景福宮站與安國站一帶，建議開門就到避開人潮，換崗儀式提前 15 分鐘卡位。",food:"土俗村蔘雞湯、通仁市場油煎餅便當、北村手工餃子",bestTime:"上午 9–11 點光線最佳，換崗儀式前後",address:"首爾特別市鐘路區社稷路161",openHours:"09:00–18:00（依季節調整，週二休）"},
"bukchon":{story:"位於景福宮與昌德宮之間，朝鮮時代是兩班貴族的住宅區，六百多年來保存完整的韓屋聚落，如今許多韓屋改建為茶館、工坊與民宿。",highlights:["北村八景拍照點，巷弄遠眺首爾塔","韓屋屋簷層層疊疊的經典畫面","傳統工坊體驗韓紙、刺繡與茶道","清晨藍調時刻的寧靜巷弄"],tips:"這裡是居民生活區，請輕聲慢行、勿闖入私人住宅；部分巷弄假日有參觀時間限制，請留意現場告示。",food:"北村手工餃子、安國站附近傳統茶館、仁寺洞韓定食",bestTime:"清晨或傍晚，避開正午人潮",address:"首爾特別市鐘路區北村路一帶",openHours:"全天開放（居民區請保持安靜）"},
"myeongdong":{story:"朝鮮時代稱「明禮坊」，是漢陽城的商業中心；今日是韓國最具代表性的購物商圈，美妝品牌旗艦店與街頭小吃攤密度全韓最高。",highlights:["韓國美妝品牌一次逛齊，退稅方便","街頭小吃：雞蛋糕、糖葫蘆、烤龍蝦起司","明洞大教堂哥德式建築","夜晚霓虹與人潮的城市活力"],tips:"美妝店常有滿額贈與退稅服務，記得帶護照；小吃攤多收現金或刷卡，先問價格再點。",food:"明洞餃子（刀削麵）、王妃家烤肉、街頭小吃一條街",bestTime:"傍晚到夜晚最熱鬧",address:"首爾特別市中區明洞一帶",openHours:"店家多為 10:30–22:30"},
"namsan-tower":{story:"1975 年啟用，原為電波塔，1980 年開放展望台後成為首爾地標；塔身燈光顏色會隨首爾空氣品質變化，藍色代表空氣良好。",highlights:["360 度展望台俯瞰首爾夜景","情侶鎖牆與愛心造型打卡點","南山纜車夜景","塔下八角亭與首爾城牆步道"],tips:"日落前 1 小時上山可同時看夕陽與夜景；纜車假日排隊久，可搭循環巴士上山。",food:"南山炸豬排一條街、明洞商圈晚餐",bestTime:"日落前後，夜景最美",address:"首爾特別市龍山區南山公園路105",openHours:"展望台約 10:00–23:00（依季節調整）"},
"hongdae":{story:"因弘益大學美術系而興起的青年文化區，獨立樂團、街頭表演與設計小店在此發跡，是韓國流行文化與夜生活的發源地之一。",highlights:["週末街頭藝人表演與自由市場","獨立服飾、文創小店挖寶","延南洞咖啡街與京義線林道散步","夜晚酒吧與 Live House"],tips:"週五、週六夜晚最熱鬧；延南洞與上水站周邊比主街更文青，適合下午慢慢逛。",food:"弘大烤肉吃到飽、延南洞甜點咖啡、辣炒雞排",bestTime:"下午逛店、夜晚看表演",address:"首爾特別市麻浦區弘益路一帶",openHours:"店家多為 11:00–23:00，夜店至深夜"},
"insadong":{story:"朝鮮時代是官署與兩班住宅區，後來成為古董與書畫交易中心，如今是首爾保存傳統工藝最完整的一條街。",highlights:["森吉街（Ssamzigil）螺旋式文創商場","韓紙、陶器、毛筆等傳統工藝品","巷弄裡的傳統茶館與韓定食","週末街頭藝術表演"],tips:"主街紀念品可比價，巷子裡的老店品質更好；買陶器請店家加強包裝並隨身攜帶。",food:"傳統茶館五味子茶、韓定食、仁寺洞餃子",bestTime:"上午人少，午後茶館休憩",address:"首爾特別市鐘路區仁寺洞街",openHours:"店家多為 10:00–21:00"},
"dongdaemun":{story:"由建築師札哈哈蒂設計，2014 年開幕的流線型地標，建於舊東大門運動場原址，結合展覽、設計商店與時尚秀場。",highlights:["夜晚 LED 玫瑰花海（冬季）","國際設計展覽與快閃店","屋頂公園與未來感建築曲線","周邊東大門批發市場深夜購物"],tips:"展覽多需購票，戶外廣場免費；東大門服飾批發多在深夜營業，散客建議去零售商場。",food:"東大門一隻雞、廣藏市場步行可達",bestTime:"傍晚點燈後最美",address:"首爾特別市中區乙支路281",openHours:"戶外全天，展館約 10:00–19:00"},
"haeundae":{story:"釜山最著名的海水浴場，1.5 公里弧形沙灘正對高樓天際線，每年夏季吸引上千萬遊客，也是釜山國際影展的周邊舞台。",highlights:["清晨日出與夜晚海雲台燈光","海雲台傳統市場海鮮與小吃","冬柏島散步道與 APEC 世峰樓","海邊咖啡廳看海發呆"],tips:"夏季陽傘與救生員區有管制範圍；非夏季來散步更清幽，海風大記得帶外套。",food:"海雲台市場海鮮湯、豬肉湯飯、釜山魚糕",bestTime:"清晨日出或傍晚夕陽",address:"釜山廣域市海雲台區海雲台海邊路264",openHours:"海灘全天開放，夏季游泳季有管制時段"},
"gamcheon":{story:"1950 年代韓戰難民在此依山搭建房屋，2009 年「村莊美術計畫」將房屋漆成彩色、加入壁畫與裝置，搖身成為釜山最熱門的藝術村。",highlights:["小王子與沙漠狐狸雕像合影","彩色房子層層堆疊的全景展望台","巷弄壁畫與集章地圖探險","文創小店與海景咖啡廳"],tips:"坡道多、階梯陡，穿好走的鞋；買集章地圖按路線走不迷路，居民區請勿喧嘩。",food:"村內咖啡廳、土城站周邊釜山小吃",bestTime:"上午光線順，避開正午逆光",address:"釜山廣域市沙下區甘川洞一帶",openHours:"全天開放（商家約 09:00–18:00）"},
"bulguksa":{story:"始建於 528 年、774 年大修完成的新羅古剎，供奉釋迦牟尼佛的佛國淨土，青雲橋、白雲橋與多寶塔、釋迦塔皆為國寶，1995 年列入世界文化遺產。",highlights:["青雲橋與白雲橋的千年石階","多寶塔與釋迦塔雙塔對望","櫻花與楓葉季的寺院色彩","與石窟庵同遊（車程約 15 分鐘）"],tips:"慶州市區搭公車約 40 分鐘；清晨遊客最少，寺內請保持安靜、勿跨越圍欄。",food:"佛國寺前山菜拌飯、慶州皇南麵包",bestTime:"清晨或平日上午",address:"慶尚北道慶州市佛國路385",openHours:"約 09:00–18:00（依季節調整）"},
"seongsan":{story:"約十萬年前海底火山噴發形成的凝灰岩火山口，高 182 公尺，火山口直徑 600 公尺，2007 年列入世界自然遺產，是濟州最具代表性的地標。",highlights:["登頂俯瞰火山口與濟州東岸","日出時分的金色海面","山腳海女表演與現撈海鮮","遠眺牛島與城山港"],tips:"登頂約 30–40 分鐘，階梯較陡；看日出請查當日日出時間並提前出發，風大注意保暖。",food:"城山港海女之家海鮮、黑豬肉烤肉",bestTime:"清晨日出或上午晴天",address:"濟州特別自治道西歸浦市城山邑日出路284-12",openHours:"約 07:30–19:00（依季節調整，售票至日落前）"},
"jeonju-hanok":{story:"全州是朝鮮王朝發源地，韓屋村保留 700 多棟傳統韓屋，是韓國規模最大的韓屋聚落，也是全州拌飯與韓紙工藝的故鄉。",highlights:["穿韓服逛韓屋老街拍照","慶基殿與全州鄉校","韓屋住宿體驗一晚","南川橋與滋滿壁畫村"],tips:"週末人潮多，住一晚韓屋可避開一日遊人潮；韓服租借多含髮型，記得比價。",food:"全州拌飯、豆芽湯飯、PNB 巧克力派、街頭串燒",bestTime:"清晨與夜晚燈火最有氛圍",address:"全羅北道全州市完山區麒麟大路99",openHours:"全天開放（商家約 09:00–21:00）"},
"suwon-hwaseong":{story:"1796 年正祖大王為遷移父親思悼世子陵墓並建設新都市而築，融合東西方築城技術，1997 年列入世界文化遺產，城牆全長約 5.7 公里。",highlights:["長安門與華虹門夜景","沿城牆步行一圈的城郭風光","華城行宮與武藝表演","熱氣球俯瞰水原（需預約）"],tips:"從首爾搭地鐵 1 號線約 1 小時；城牆全程約 2–3 小時，挑長安門到華虹門精華段即可。",food:"水原排骨、水原炸雞一條街",bestTime:"傍晚走城牆看夜景",address:"京畿道水原市八達區正祖路825",openHours:"城牆全天，行宮約 09:00–18:00"},
"songdo":{story:"仁川松島是填海造陸的國際新都市，中央公園以海水人工水道貫穿摩天大樓群，被譽為「韓國的曼哈頓」，也是許多韓劇取景地。",highlights:["人工水道遊船與獨木舟","G-Tower 展望台免費俯瞰全景","夜晚大樓燈光倒影","Tri-Bowl 與現代建築巡禮"],tips:"離仁川機場約 30 分鐘，適合抵達日或離境前安排；展望台假日不開放請先確認。",food:"松島現代百貨美食街、仁川唐人街炸醬麵",bestTime:"傍晚到夜晚燈光最美",address:"仁川廣域市延壽區松島一帶",openHours:"公園全天，遊船約 10:00–21:00"},
"changdeokgung":{story:"1405 年興建的離宮，是朝鮮君王居住最久的宮殿，建築順應自然地勢，後苑（秘苑）保存完整的韓國傳統庭園，1997 年列入世界文化遺產。",highlights:["後苑導覽：芙蓉池、宙合樓、演慶堂","仁政殿與敦化門","秋天後苑楓紅層次分明","與北村、仁寺洞串聯一日遊"],tips:"後苑採導覽制、名額有限，建議提前線上預約中文場次；週一休館。",food:"安國站韓定食、北村傳統茶館",bestTime:"上午導覽場次，光線柔和",address:"首爾特別市鐘路區栗谷路99",openHours:"09:00–18:00（依季節調整，週一休）"},
"gwangjang":{story:"1905 年開市，是韓國最早的常設市場之一，最初以布料與韓服聞名，如今以美食巷聞名國際，許多攤位傳承三代。",highlights:["綠豆煎餅現煎現吃","麻藥飯捲配芥末醬","生拌牛肉與活章魚挑戰","韓服、棉被與布料批發區"],tips:"用餐尖峰排隊久，建議 11 點前或下午 3 點後前往；多數攤位可刷卡，小額現金也備著。",food:"綠豆煎餅、麻藥飯捲、刀削麵、血腸",bestTime:"午餐前後或下午茶時段",address:"首爾特別市鐘路區昌慶宮路88",openHours:"約 09:00–23:00（美食巷至深夜，各攤不同）"},
"starfield":{story:"2017 年開幕，位於江南 COEX Mall 中央，挑高 13 公尺的巨型書牆藏書約 7 萬冊，是把圖書館變成城市客廳的代表作。",highlights:["三座巨型書牆拍照打卡","免費座位看書喝咖啡","季節主題裝置與聖誕樹","與 COEX 水族館、奉恩寺串聯"],tips:"假日人潮多，想拍空景建議平日上午；書牆高處的書為裝飾，取閱請用低層書架。",food:"COEX Mall 美食街、江南咖啡廳",bestTime:"平日上午人最少",address:"首爾特別市江南區永東大路513 COEX Mall B1",openHours:"約 10:30–22:00"},
"yeouido":{story:"漢江中的島嶼，是韓國國會與金融中心所在地，島上輪中路櫻花大道有約 1,800 棵櫻花樹，春天是首爾最盛大的賞櫻場地。",highlights:["春櫻大道與漢江夕陽","租腳踏車沿江騎行","野餐配炸雞啤酒的韓式浪漫","漢江遊覽船碼頭"],tips:"櫻花季人潮洶湧，建議平日清晨前往；野餐墊與食物可在汝矣渡口站便利商店一次買齊。",food:"漢江炸雞外送、汝矣島現代百貨美食街",bestTime:"櫻花季清晨或秋日傍晚",address:"首爾特別市永登浦區汝矣島漢江公園",openHours:"公園全天開放"},
"jagalchi":{story:"韓戰後由漁婦（札嘎其阿珠媽）在港邊擺攤發展而成，是韓國最大的海鮮市場，建築外觀如海浪，七層樓集市場、餐廳與展望台於一身。",highlights:["一樓挑海鮮、二樓現煮現吃","帝王蟹、鮑魚、生魚片拼盤","頂樓展望台看釜山港","市場阿珠媽的豪邁叫賣聲"],tips:"先確認價格與料理費再下單；生食請選新鮮度高的攤位，腸胃敏感者以熟食為主。",food:"海鮮湯、生魚片、烤鰻魚、釜山魚糕湯",bestTime:"上午最新鮮，午餐時段最熱鬧",address:"釜山廣域市中區札嘎其海岸路52",openHours:"約 05:00–22:00（每月特定週二休）"},
"taejongdae":{story:"影島最南端的海蝕台地，相傳新羅太宗武烈王曾在此射箭而得名，松林與懸崖構成釜山最原始的海岸風光。",highlights:["燈塔與神仙岩海蝕地形","Danubi 遊園列車環園","展望台遠眺對馬島（晴天）","海女村現撈海鮮"],tips:"步行環園約 1 小時多坡道，長輩建議搭遊園列車；海邊風大，帽子要固定好。",food:"海女村海鮮、影島咖啡廳",bestTime:"晴天上午，能見度最佳",address:"釜山廣域市影島區展望路24",openHours:"約 05:00–24:00（列車約 09:00–17:30）"},
"songdo-skywalk":{story:"松島海水浴場是韓國第一座公營海水浴場（1913 年），2017 年海上纜車（釜山空中郵輪）開通，雲端散步路沿海岸延伸 365 公尺。",highlights:["海上纜車橫越海灣，透明底車廂","雲端散步路走在海面上","松島龍宮雲橋","夕陽與夜間纜車燈光"],tips:"纜車風大時可能停駛，出發前查公告；透明底車廂排隊較久，一般車廂視野同樣好。",food:"松島海邊貝類燒烤、南浦洞小吃",bestTime:"傍晚夕陽時段",address:"釜山廣域市西區松島海邊路171",openHours:"纜車約 09:00–21:00（依季節調整）"},
"huinnyeoul":{story:"韓戰時期避難民在此依絕壁建屋，白色泡沫般的海浪拍打岸邊而得名「白淺灘」，近年文青咖啡廳進駐，成為影島最受歡迎的海景村落。",highlights:["沿海絕影海岸散步路","面海咖啡廳看夕陽","電影《辯護人》取景巷弄","彩繪階梯與海景展望台"],tips:"步道多階梯，穿好走的鞋；咖啡廳假日一位難求，建議平日下午前往。",food:"海景咖啡廳甜點、影島海鮮麵",bestTime:"黃昏夕陽時分",address:"釜山廣域市影島區瀛仙洞4街一帶",openHours:"全天開放（商家約 10:00–20:00）"},
"hallasan":{story:"海拔 1,947 公尺，是韓國最高峰與濟州島的母山，山頂白鹿潭火口湖相傳有神仙騎白鹿遊玩，整座山列入聯合國教科文組織生物圈保護區。",highlights:["靈室步道奇岩與雲海","御里牧步道杜鵑花海（春）","城板岳、觀音寺登頂路線（需預約）","冬季霧淞雪景"],tips:"登頂路線需提前預約且有入山截止時間；天氣變化快，防風外套、水與行動糧必備。",food:"濟州黑豬肉、山腳蕨菜湯、柑橘汁",bestTime:"清晨入山，避開午後雲霧",address:"濟州特別自治道濟州市漢拏山一帶",openHours:"依步道與季節管制入山時間"},
"udo":{story:"因形狀像臥牛而得名，是濟州最大的附屬島，島上以花生與珊瑚沙聞名，騎電動車環島一圈約 17 公里。",highlights:["牛島峰燈塔俯瞰全島","珊瑚沙灘（西濱白沙）碧綠海水","花生冰淇淋與花生馬格利","黑沙灘與海蝕洞"],tips:"渡輪需填乘船申報表並帶護照；電動車需國際駕照或租腳踏車，末班船時間務必確認。",food:"花生冰淇淋、海鮮麵、黑豬肉漢堡",bestTime:"上午上島，避開午后人潮",address:"濟州特別自治道濟州市牛島面",openHours:"渡輪約 07:30–18:30（依季節調整）"},
"hyeopjae":{story:"濟州西岸的代表海灘，白色貝殼沙與翡翠色海水相映，對岸飛揚島近在咫尺，附近有翰林公園與熔岩洞窟。",highlights:["翡翠海水與飛揚島同框","夕陽沉入海平面的絕景","翰林公園與雙龍洞窟","海邊咖啡廳與衝浪體驗"],tips:"夏季游泳區有救生員，退潮時礁岩濕滑請小心；夕陽時間提前查好卡位。",food:"海邊咖啡廳、濟州海鮮拉麵、黑豬肉",bestTime:"傍晚夕陽，夏季白天玩水",address:"濟州特別自治道濟州市翰林邑翰林路329-10",openHours:"海灘全天，夏季游泳季有管制時段"},
"daereungwon":{story:"慶州古墳群的核心，23 座新羅王族古墳散布在綠地中，天馬塚內部開放參觀，出土的金冠與天馬圖是新羅藝術的代表。",highlights:["天馬塚內部與金冠複製品","草丘與古樹的療癒風景","皇理團路文青街就在旁邊","瞻星台步行可達"],tips:"與皇理團路、瞻星台、東宮與月池可串成半日散步路線；園區遮蔭少，夏天注意防曬。",food:"皇理團路咖啡廳、慶州十元麵包、皇南麵包",bestTime:"上午或傍晚斜光最美",address:"慶尚北道慶州市啓林路9",openHours:"約 09:00–22:00（售票至 21:30）"},
"donggung":{story:"新羅王宮的別宮與太子居所，月池（雁鴨池）建於 674 年文武王時期，池中三島與十二峰造景，展現新羅園林美學，出土大量精美文物。",highlights:["夜晚燈光倒映月池的絕景","臨海殿復原建築群","出土文物展示館","與瞻星台、大陵苑串聯夜遊"],tips:"務必在黃昏前入場，一次看白天、藍調與夜景三種面貌；夜間人多，拍照請勿用閃光燈影響他人。",food:"慶州韓定食、皇理團路晚餐",bestTime:"日落前 30 分鐘入場",address:"慶尚北道慶州市源花路102",openHours:"約 09:00–22:00（售票至 21:30）"},
"nami":{story:"北漢江中的半月形島嶼，因《冬季戀歌》爆紅成為亞洲旅客朝聖地，島上自稱「南怡共和國」，有自己的護照與貨幣概念，水杉與銀杏大道四季皆美。",highlights:["水杉大道與銀杏林大道","冬季戀歌初吻雪人像","租腳踏車或搭小火車環島","高空滑索登島（Zip-wire）"],tips:"首爾出發建議搭 ITX 到加平站再轉公車；秋冬週末人潮洶湧，平日前往品質最好。",food:"島上春川炒雞排、加平松子麵包",bestTime:"清晨入島或平日",address:"江原特別自治道春川市南山面南怡島街1",openHours:"渡輪約 08:00–21:00（依季節調整）"},
"seoraksan":{story:"韓國第三高峰（大青峰 1,708 公尺），奇岩峭壁被譽為「小金剛」，1970 年指定為國立公園，秋楓與冬雪是韓國山岳風景的極致。",highlights:["權金城纜車登高看奇岩","飛仙台與金剛窟步道","新興寺大佛與溪谷","秋天楓紅滿山（10 月中下旬）"],tips:"首爾搭高速巴士至束草約 2.5 小時；楓葉季纜車排隊可達數小時，務必清晨抵達。",food:"束草中央市場炸雞、阿爸村魷魚血腸、雪嶽山山菜拌飯",bestTime:"清晨入園，楓季避開週末",address:"江原特別自治道束草市雪嶽山路一帶",openHours:"依步道管制，纜車約 09:00–17:00"},
"suncheonman":{story:"韓國代表性的沿岸濕地，5.4 平方公里蘆葦原與潮汐水道是黑面琵鷺等候鳥棲地，2013 年順天灣國際庭園博覽會讓這裡成為生態旅遊重鎮。",highlights:["龍山展望台 S 形水道夕陽","蘆葦原木棧道漫步","生態遊船看候鳥","順天灣國家庭園（另區）"],tips:"夕陽是精華，建議下午 3 點後入園走上展望台；蘆葦最美在 10–11 月，防蚊液必備。",food:"順天泥蚶定食、順天湯飯",bestTime:"傍晚夕陽前 2 小時入園",address:"全羅南道順天市順天灣街513-25",openHours:"約 08:00–日落（依季節調整）"},
"everland":{story:"1976 年開園，是韓國規模最大的主題樂園，結合遊樂設施、野生動物園與四季花園，木造雲霄飛車 T Express 曾是世界最陡木造飛車。",highlights:["T Express 木造雲霄飛車","野生動物園與熊貓世界","四季花園：鬱金香、玫瑰、萬聖節","夜間燈光遊行與煙火"],tips:"下載官方 App 預約熱門設施（Smart Queue）；門票價格依日期浮動，提前線上購票較便宜。",food:"園內韓式炸雞、吉拿棒、龍仁周邊韓食",bestTime:"開園即入場，先玩熱門設施",address:"京畿道龍仁市處仁區愛寶樂園路199",openHours:"約 10:00–21:00（依日期調整）"},
"gongsanseong":{story:"475 年百濟遷都熊津（今公州）後興建的王城，沿錦江而築，城牆融合土城與石城，2015 年與扶餘、益山遺跡一同列入世界文化遺產。",highlights:["錦江沿岸城牆步道","雙樹亭與公山亭展望","百濟文化節（秋季）","與武寧王陵、國立公州博物館串聯"],tips:"園區清幽、遊客不多，適合慢走；與扶餘可排一日百濟歷史之旅，交通以巴士或自駕為主。",food:"公州烤栗子、公州韓定食、錦江邊咖啡",bestTime:"上午或傍晚斜光",address:"忠清南道公州市錦城洞一帶",openHours:"約 09:00–18:00（依季節調整）"}
};
DEFAULT_SPOTS.forEach(s=>{Object.assign(s,EXTRA[s.id],DETAILS[s.id]||{}); s.published=true;});
/* ---------- 資料層：預設資料 + 本機編輯覆蓋（後臺管理） ----------
   GitHub Pages 為靜態網站，後臺編輯存在 localStorage；
   匯出 JSON 交管理者寫回程式後發布，才會對所有訪客生效。 */
const SPOTS_KEY="koreaTripPlanner.spots.v1";
const LOG_KEY="koreaTripPlanner.adminLog.v1";
const META_KEY="koreaTripPlanner.spotsMeta.v1";
const DATA_VERSION=2; /* v2：32 景點＋詳情欄位（2026-12 內容擴充） */
const OLD_DEFAULT_IDS=["gyeongbokgung","bukchon","myeongdong","namsan-tower","hongdae","insadong","dongdaemun","haeundae","gamcheon","bulguksa","seongsan","jeonju-hanok","suwon-hwaseong","songdo"];
let upgradeNotice="";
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
s.story=String(s.story||"");
s.highlights=Array.isArray(s.highlights)?s.highlights.map(String).filter(Boolean):String(s.highlights||"").split(/\n+/).map(x=>x.trim()).filter(Boolean);
s.tips=String(s.tips||"");
s.food=String(s.food||"");
s.bestTime=String(s.bestTime||"");
s.address=String(s.address||"");
s.openHours=String(s.openHours||"");
return s;
}
function readMeta(){
try{const m=JSON.parse(localStorage.getItem(META_KEY)||"null");
if(m&&typeof m==="object")return m;}catch(e){}
return null;
}
function writeMeta(meta){try{localStorage.setItem(META_KEY,JSON.stringify(meta));}catch(e){}}
function hasUserEdits(list){
/* 舊版資料若與原始 14 景點 id 集合相同、且操作紀錄無編輯類紀錄，視為未編輯 */
try{
const log=JSON.parse(localStorage.getItem(LOG_KEY)||"[]");
if(Array.isArray(log)&&log.some(x=>["編輯","新增","刪除","上架","下架","匯入"].includes(x.type)))return true;
}catch(e){}
const ids=list.map(x=>x.id).sort().join(",");
return ids!==[...OLD_DEFAULT_IDS].sort().join(",");
}
function loadSpots(){
let local=null;
try{
const raw=localStorage.getItem(SPOTS_KEY);
if(raw){const list=JSON.parse(raw);
if(Array.isArray(list)&&list.length)local=list.map(normalizeSpot).filter(x=>x.id&&x.name);}
}catch(e){}
const meta=readMeta();
if(!meta||meta.version<DATA_VERSION){
if(!local){
writeMeta({version:DATA_VERSION,edited:false});
return cloneSpots(DEFAULT_SPOTS);
}
if(!hasUserEdits(local)){
/* 舊版未編輯：自動升級為新預設資料 */
try{localStorage.removeItem(SPOTS_KEY);}catch(e){}
writeMeta({version:DATA_VERSION,edited:false,upgradedFrom:meta?meta.version:1});
upgradeNotice="景點資料已自動升級為新版 "+DEFAULT_SPOTS.length+" 個景點（含詳情欄位）。";
return cloneSpots(DEFAULT_SPOTS);
}
/* 有使用者編輯：保留編輯並提示 */
writeMeta({version:DATA_VERSION,edited:true,pendingUpgrade:true});
upgradeNotice="偵測到你先前在本機編輯過景點資料，已保留你的編輯；網站預設資料已更新為 "+DEFAULT_SPOTS.length+" 個景點，如需取得新內容請使用下方「還原原始景點」（會清除本機編輯）或先匯出 JSON 備份。";
return local;
}
if(local)return local;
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
function saveSpots(edited){
try{localStorage.setItem(SPOTS_KEY,JSON.stringify(SPOTS));}catch(e){}
const meta=readMeta()||{version:DATA_VERSION};
meta.version=DATA_VERSION;
meta.edited=edited!==false;
if(edited===false)delete meta.pendingUpgrade;
writeMeta(meta);
}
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
const REGION_COLORS={"首爾":"#e63b4e","釜山":"#0e9594","慶州":"#f2a03d","濟州":"#2b5ea7","全州":"#7b5ea7","水原":"#4c956c","仁川":"#5b8e7d","江原道":"#3a7ca5","京畿道":"#d1495b","全羅南道":"#6a994e","忠清南道":"#9c6644"};
const THEME_COLORS={"歷史古蹟":"#b5651d","購物美食":"#e63b4e","城市夜景":"#2b5ea7","文化藝術":"#7b5ea7","自然風光":"#0e9594","主題樂園":"#ef476f"};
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
if(filters.search&&!(s.name+s.ko+s.region+s.theme+s.env+s.groups.join("")+s.desc+(s.story||"")+(s.food||"")+(s.address||"")+(s.highlights||[]).join("")).toLowerCase().includes(filters.search))return false;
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
(!filters.search||(s.name+s.ko+s.region+s.theme+s.desc+(s.story||"")+(s.food||"")).toLowerCase().includes(filters.search)));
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
<span class="spot-actions"><button class="btn btn-outline-dark btn-small" data-detail="${esc(s.id)}">看詳情</button>
<button class="btn btn-primary btn-small ${inPlan(s.id)?"btn-added":""}" data-add="${esc(s.id)}">${inPlan(s.id)?"✓ 已加入":"＋ 加入行程"}</button></span>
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

/* ---------- 景點詳情彈窗 ---------- */
function openSpotDetail(id){
const s=spotById[id]; if(!s)return false;
const modal=$("#spotModal"); if(!modal)return false;
$("#modalContent").innerHTML=`
<div class="modal-photo"><img src="${esc(s.img)}" alt="${esc(s.name)}真實照片">
<div class="spot-tags"><span>${esc(s.region)}</span><span>${esc(s.theme)}</span><span>${esc(s.env)}</span></div></div>
<div class="modal-body">
<h3>${esc(s.name)}<span class="ko">${esc(s.ko)}</span></h3>
<p class="modal-desc">${esc(s.desc)}</p>
${s.story?`<h4>📖 歷史與故事</h4><p>${esc(s.story)}</p>`:""}
${s.highlights&&s.highlights.length?`<h4>✨ 必看亮點</h4><ul class="modal-highlights">${s.highlights.map(h=>`<li>${esc(h)}</li>`).join("")}</ul>`:""}
${s.tips?`<h4>💡 參觀小撇步</h4><p>${esc(s.tips)}</p>`:""}
${s.food?`<h4>🍜 周邊美食</h4><p>${esc(s.food)}</p>`:""}
<dl class="spot-meta modal-meta">
<div><dt>建議停留</dt><dd>約 ${s.hours} 小時</dd></div>
<div><dt>門票</dt><dd>${esc(s.costLabel)}</dd></div>
<div><dt>最佳季節</dt><dd>${esc(s.season)}</dd></div>
<div><dt>建議時段</dt><dd>${esc(s.bestTime||"—")}</dd></div>
<div><dt>開放時間</dt><dd>${esc(s.openHours||"—")}</dd></div>
<div><dt>熱門度</dt><dd>${s.pop===null?"—":s.pop+" / 100"}</dd></div>
<div style="grid-column:1/-1"><dt>地址／所在區</dt><dd>${esc(s.address||s.region)}</dd></div>
<div style="grid-column:1/-1"><dt>交通方式</dt><dd>${esc(s.transport)}</dd></div>
</dl>
<div class="modal-actions">
<button class="btn btn-primary" data-add="${esc(s.id)}">${inPlan(s.id)?"✓ 已在行程中":"＋ 加入行程"}</button>
<button class="btn btn-outline-dark" data-modal-close type="button">關閉</button>
</div>
</div>`;
modal.hidden=false;
if(document.body&&document.body.classList)document.body.classList.add("modal-open");
return true;
}
function closeSpotDetail(){
const modal=$("#spotModal"); if(modal)modal.hidden=true;
if(document.body&&document.body.classList)document.body.classList.remove("modal-open");
}
/* ---------- 推薦路線 ---------- */
function renderRoutes(){
$("#routeGrid").innerHTML=ROUTES.map(r=>`
<article class="route-card">
<div class="photo"><img src="${r.img}" alt="${r.title}" loading="lazy"></div>
<div class="route-body">
<span class="route-days">${r.days} 天路線</span>
<h3>${r.title}</h3><p>${r.desc}</p>
<div class="route-meta">${r.audience?`<span>👥 ${esc(r.audience)}</span>`:""}${r.budget?`<span>💰 ${esc(r.budget)}</span>`:""}</div>
<ul class="route-list">${r.plan.map((day,i)=>`<li>第 ${i+1} 天：${day.map(id=>spotById[id]?spotById[id].name:id).join(" → ")}${r.dayNotes&&r.dayNotes[i]?`<span class="route-note">${esc(r.dayNotes[i])}</span>`:""}</li>`).join("")}</ul>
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
const rc=$("#heroRouteCount"); if(rc)rc.textContent=ROUTES.length;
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
(!frontFilters.search||(s.name+s.ko+s.region+s.theme+s.env+s.groups.join("")+s.desc+(s.story||"")+(s.food||"")+(s.address||"")+(s.highlights||[]).join("")).toLowerCase().includes(frontFilters.search))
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
{key:"season",label:"最佳季節",test:s=>!!s.season},
{key:"story",label:"歷史故事",test:s=>(s.story||"").length>=20},
{key:"highlights",label:"必看亮點",test:s=>(s.highlights||[]).length>=3},
{key:"tips",label:"參觀撇步",test:s=>(s.tips||"").length>=10},
{key:"food",label:"周邊美食",test:s=>!!s.food},
{key:"bestTime",label:"建議時段",test:s=>!!s.bestTime},
{key:"address",label:"地址",test:s=>!!s.address},
{key:"openHours",label:"開放時間",test:s=>!!s.openHours}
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
if((s.story||"").length<20)list.push("缺歷史故事或太短");
if((s.highlights||[]).length<3)list.push("必看亮點少於 3 點");
if((s.tips||"").length<10)list.push("缺參觀小撇步");
if(!s.food)list.push("缺周邊美食");
if(!s.address)list.push("缺地址");
if(!s.openHours)list.push("缺開放時間");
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
(!adminFilters.search||(s.name+s.ko+s.region+s.theme+s.desc+(s.story||"")+(s.food||"")).toLowerCase().includes(adminFilters.search))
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
const notice=$("#adminUpgradeNotice");
if(notice){notice.hidden=!upgradeNotice;notice.textContent=upgradeNotice;}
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
if(!confirm("確定要還原為原始 "+DEFAULT_SPOTS.length+" 個景點嗎？目前本機編輯（新增/修改/刪除）將被清除。"))return false;
SPOTS=cloneSpots(DEFAULT_SPOTS);
saveSpots(false); upgradeNotice=""; logAction("還原","還原為原始 "+DEFAULT_SPOTS.length+" 個景點資料"); renderAll();
toast("已還原原始 "+DEFAULT_SPOTS.length+" 個景點");
return true;
}
function exportData(){
return {site:"korea-trip-planner",version:2,exportedAt:new Date().toISOString(),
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
$("#f-story").value=s?s.story:"";
$("#f-highlights").value=s?(s.highlights||[]).join("\n"):"";
$("#f-tips").value=s?s.tips:"";
$("#f-food").value=s?s.food:"";
$("#f-bestTime").value=s?s.bestTime:"";
$("#f-address").value=s?s.address:"";
$("#f-openHours").value=s?s.openHours:"";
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
story:$("#f-story").value.trim(),
highlights:$("#f-highlights").value.split(/\n+/).map(x=>x.trim()).filter(Boolean),
tips:$("#f-tips").value.trim(),
food:$("#f-food").value.trim(),
bestTime:$("#f-bestTime").value.trim(),
address:$("#f-address").value.trim(),
openHours:$("#f-openHours").value.trim(),
hot:$("#f-hot").checked,
published:$("#f-published").checked
};
}
/* ================= 三檢視路由 ================= */
let currentView="home";
const ANCHOR_VIEW={home:"home",hot:"home","explore-front":"home",routes:"home",planner:"home",tips:"home",food:"home",seasons:"home",guide:"home",faq:"home",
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
const detailBtn=e.target.closest("[data-detail]");
if(detailBtn)return openSpotDetail(detailBtn.dataset.detail);
const modalClose=e.target.closest("[data-modal-close]");
if(modalClose)return closeSpotDetail();
const add=e.target.closest("[data-add]"); if(add){addSpot(add.dataset.add);return;}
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
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSpotDetail();});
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
