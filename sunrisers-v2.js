"use strict";

const V2Supabase = window.supabase.createClient(SupabaseUrl, SupabasePublishableKey);
window.SunrisePresenceClient=V2Supabase;

const V2Text = {
    "zh-TW": {period:"時段",zone:"戰區",red:"🔴 紅星隱密任務",yes:"有任務",no:"無任務",today:"派出當日任務",saved:"派出已保留任務",save:"保留至週六",dispatchAll:"週六集中派出（含本日任務）",dispatchSaved:"週六派出已保留任務（有則派出）",missionRule:"隱密任務最多可保留 3 個；週日至週五有任務時先保留，週六集中派出可用任務（最多 3 個）。",truck:"🚚 貨車",ur:"限 UR",ssr:"優先 SSR 再 UR",event:"✨ 事件",zombie:"🧟 殭屍入侵",boss:"👹 狂暴首領(國會周圍)",vanguard:"👨‍🏫 先鋒教官",doomsday:"🌋 末日降臨(打3隻阿胖)",none:"無特殊大型活動",drill:"⚔️ 聯盟軍演",note:"📝 備註",exp:"需要打完遠征",shop:"購買商店物品",radar:"存雷達",mine:"晚上挖礦到隔天10點(不能離開礦點)",on:"護盾 ON (GMT+8 10:00)",off:"護盾 OFF (GMT+8 10:00)",noDuty:"暫無設定"},
    en: {period:"Period",zone:"Zones",red:"🔴 Red Star Hidden Missions",yes:"Available",no:"None",today:"Dispatch today’s mission",saved:"Dispatch saved missions",save:"Save for Saturday",dispatchAll:"Dispatch all available missions on Saturday (including today’s)",dispatchSaved:"Dispatch saved missions on Saturday (if any)",missionRule:"Up to 3 hidden missions can be stored. Save missions Sunday through Friday, then dispatch the available missions on Saturday (up to 3).",truck:"🚚 Truck",ur:"UR only",ssr:"SSR first, then UR",event:"✨ Event",zombie:"🧟 Zombie Invasion",boss:"👹 Rampage Boss",vanguard:"👨‍🏫 Vanguard",doomsday:"🌋 Doomsday",none:"No major event",drill:"⚔️ Drill",note:"📝 Note",exp:"Complete Campaign",shop:"Purchase Shop Items",radar:"Save Radar tasks",mine:"Mine overnight until 10 AM",on:"Shield ON (10:00 AM)",off:"Shield OFF (10:00 AM)",noDuty:"Not configured"},
    vi: {period:"Thời gian",zone:"Chiến khu",red:"🔴 Nhiệm vụ bí mật Sao Đỏ",yes:"Có nhiệm vụ",no:"Không có",today:"Gửi nhiệm vụ hôm nay",saved:"Gửi nhiệm vụ đã lưu",save:"Lưu đến thứ Bảy",dispatchAll:"Gửi tất cả nhiệm vụ có thể vào thứ Bảy (kể cả hôm nay)",dispatchSaved:"Gửi nhiệm vụ đã lưu vào thứ Bảy (nếu có)",missionRule:"Có thể lưu tối đa 3 nhiệm vụ bí mật. Từ Chủ nhật đến thứ Sáu hãy lưu nhiệm vụ; thứ Bảy gửi các nhiệm vụ hiện có (tối đa 3).",truck:"🚚 Xe tải",ur:"Chỉ UR",ssr:"Ưu tiên SSR -> UR",event:"✨ Sự kiện",zombie:"🧟 Thây ma xâm chiếm",boss:"👹 Boss cuồng bạo",vanguard:"👨‍🏫 Huấn luyện viên",doomsday:"🌋 Ngày tận thế",none:"Không có sự kiện",drill:"⚔️ Diễn tập liên minh",note:"📝 Ghi chú",exp:"Hoàn thành Viễn chinh",shop:"Mua đồ trong Shop",radar:"Lưu nhiệm vụ Radar",mine:"Đào mỏ qua đêm",on:"Bật Khiên (09:00 AM ICT)",off:"Tắt Khiên (09:00 AM ICT)",noDuty:"Chưa thiết lập"},
    ja: {period:"期間",zone:"戦区",red:"🔴 レッドスターの秘密任務",yes:"任務あり",no:"なし",today:"本日の任務を派遣",saved:"保存済み任務を派遣",save:"土曜日まで保存",dispatchAll:"土曜日に利用可能な任務をまとめて派遣（当日分を含む）",dispatchSaved:"土曜日に保存済み任務を派遣（あれば）",missionRule:"秘密任務は最大3件まで保存できます。日曜から金曜までは保存し、土曜日に利用可能な任務をまとめて派遣してください（最大3件）。",truck:"🚚 トラック",ur:"URのみ",ssr:"SSR優先、その後UR",event:"✨ イベント",zombie:"🧟 ゾンビ襲来",boss:"👹 暴走ボス",vanguard:"👨‍🏫 ヴァンガード",doomsday:"🌋 ドゥームズデイ",none:"大型イベントなし",drill:"⚔️ 同盟演習",note:"📝 メモ",exp:"遠征を完了",shop:"ショップ商品を購入",radar:"レーダー任務を保存",mine:"翌日11時まで夜間採掘",on:"シールド ON（JST 11:00）",off:"シールド OFF（JST 11:00）",noDuty:"未設定"}
};

for (const l of SunriseLocale.extra) V2Text[l]=SunriseLocale.component("schedule",l);
function GetV2Language(){return window.i18next&&i18next.language?i18next.language:"zh-TW";}
function GetV2Text(){return V2Text[GetV2Language()]||V2Text.en;}
function GetTaiwanNow(){const now=new Date();return new Date(now.getTime()+now.getTimezoneOffset()*60000+8*3600000);}
function GetLogicDate(){const now=GetTaiwanNow(),logicDate=new Date(now);if(now.getHours()<10)logicDate.setDate(logicDate.getDate()-1);return new Date(logicDate.getFullYear(),logicDate.getMonth(),logicDate.getDate());}
function GetDutyWeekStart(date){const result=new Date(date),day=result.getDay();result.setDate(result.getDate()+(day===0?-6:1-day));result.setHours(10,0,0,0);return result;}
function ToDateKey(date){return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");}

async function LoadDuty(){
    const dutyElement=document.getElementById("dutyList");
    try{
        const weekStart=ToDateKey(GetDutyWeekStart(GetTaiwanNow()));
        const overrideResult=await V2Supabase.from("duty_week_overrides").select("member_ids").eq("week_start",weekStart).maybeSingle();
        if(overrideResult.error)throw overrideResult.error;
        let memberIds=overrideResult.data?overrideResult.data.member_ids:null;
        if(!memberIds){
            const settingsResult=await V2Supabase.from("duty_settings").select("rotation_groups, anchor_week").eq("id",1).maybeSingle();
            if(settingsResult.error)throw settingsResult.error;
            const settings=settingsResult.data;
            if(settings&&Array.isArray(settings.rotation_groups)&&settings.rotation_groups.length>0){
                const weeks=Math.round((Date.parse(weekStart+"T00:00:00Z")-Date.parse(settings.anchor_week+"T00:00:00Z"))/604800000),groups=settings.rotation_groups,index=((weeks%groups.length)+groups.length)%groups.length;
                memberIds=groups[index];
            }
        }
        if(!Array.isArray(memberIds)||memberIds.length===0){dutyElement.textContent=GetV2Text().noDuty;return;}
        const memberResult=await V2Supabase.from("members").select("id, game_name").in("id",memberIds);
        if(memberResult.error)throw memberResult.error;
        const memberMap=new Map((memberResult.data||[]).map(member=>[String(member.id),member.game_name]));
        const names=memberIds.map(id=>memberMap.get(String(id))).filter(Boolean);
        dutyElement.textContent=names.length>0?names.join(" 、 "):GetV2Text().noDuty;
    }catch(error){console.error("LoadDuty failed:",error);dutyElement.textContent="讀取失敗";}
}

function GetTaipeiTrainDateKey(now=new Date()){
    const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
    const part=k=>parts.find(p=>p.type===k).value;
    return part("year")+"-"+part("month")+"-"+part("day");
}

function GetTrainMonday(dateKey){
    const date=new Date(dateKey+"T00:00:00Z");
    date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
    return date.toISOString().slice(0,10);
}

const TrainScheduleText={
    "zh-TW":{empty:"尚未排班",failed:"讀取失敗"},
    en:{empty:"No train schedule",failed:"Unable to load"},
    vi:{empty:"Chưa xếp lịch",failed:"Không thể tải"},
    ja:{empty:"予定未設定",failed:"読み込みに失敗しました"}
};
let TrainLoadSequence=0;
let LastTrainDateKey="";
async function LoadTrain(){
    const element=document.getElementById("trainDriver");
    if(!element)return;
    const seq=++TrainLoadSequence,dateKey=GetTaipeiTrainDateKey(),week=GetTrainMonday(dateKey);
    const text=TrainScheduleText[GetV2Language()]||TrainScheduleText.en;
    LastTrainDateKey=dateKey;
    const current=()=>seq===TrainLoadSequence&&dateKey===GetTaipeiTrainDateKey();
    try{
        const weekResult=await V2Supabase.from("train_weeks").select("id").eq("week_start",week).maybeSingle();
        if(weekResult.error)throw weekResult.error;
        if(!current())return;
        element.style.whiteSpace="pre-line";
        if(!weekResult.data){element.textContent=text.empty;return;}
        const result=await V2Supabase.from("train_schedule_assignments")
            .select("slot_no,member_id,scheduled_start,scheduled_end")
            .eq("train_week_id",weekResult.data.id).eq("service_date",dateKey).order("slot_no");
        if(result.error)throw result.error;
        if(!current())return;
        const slots=result.data||[];
        if(!slots.length){element.textContent=text.empty;return;}
        const ids=[...new Set(slots.map(s=>s.member_id))];
        const members=await V2Supabase.from("members").select("id,game_name").in("id",ids);
        if(members.error)throw members.error;
        if(!current())return;
        const names=new Map((members.data||[]).map(m=>[String(m.id),m.game_name]));
        const dateLabel=new Intl.DateTimeFormat(GetV2Language(),{timeZone:"UTC",weekday:"long",month:"numeric",day:"numeric"}).format(new Date(dateKey+"T00:00:00Z"));
        const lines=slots.map(slot=>{
            const start=String(slot.scheduled_start||"").slice(0,5),end=String(slot.scheduled_end||"").slice(0,5);
            return start+"–"+end+" · "+(names.get(String(slot.member_id))||"—");
        });
        element.textContent=[dateLabel,...lines].join("\n");
    }catch(error){
        if(current()){console.error("LoadTrain failed:",error);element.textContent=text.failed;}
    }
}
function RefreshTrainDate(){
    if(GetTaipeiTrainDateKey()!==LastTrainDateKey)LoadTrain();
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)RefreshTrainDate();});
setInterval(RefreshTrainDate,60000);

function RenderStrategy(){
    const text=GetV2Text(),logicZero=GetLogicDate();
    const zones=[["1769","1772","1775","1776","1783","1789","1790","1793","1796","1808","1818","1824","1826"],["1765","1770","1771","1777","1778","1779","1784","1785","1791","1797","1798","1814","1822"],["1766","1767","1768","1773","1774","1780","1781","1782","1786","1787","1788","1792","1794","1795"]];
    const baseRotation=new Date(2026,2,20);let zoneIndex=Math.floor((logicZero-baseRotation)/86400000)%3;if(zoneIndex<0)zoneIndex+=3;
    const displayHour=GetV2Language()==="vi"?9:GetV2Language()==="ja"?11:10,displayEnd=new Date(logicZero.getTime()+86400000);
    document.getElementById("zone").innerHTML="<strong>"+text.period+"：</strong>"+(logicZero.getMonth()+1)+"/"+logicZero.getDate()+" "+displayHour+":00 AM ~ "+(displayEnd.getMonth()+1)+"/"+displayEnd.getDate()+" "+displayHour+":00 AM "+(GetV2Language()==="vi"?"(GMT+7)":GetV2Language()==="ja"?"(GMT+9)":"(GMT+8)")+"<br><strong>"+text.zone+"：</strong>"+zones[zoneIndex].join(", ");
    let strategyHtml="<div class='today-row'>"+text.missionRule+"</div>";
    for(let index=0;index<7;index+=1){
        const loopDate=new Date(logicZero.getTime()+index*86400000),dayOfWeek=loopDate.getDay(),hasRed=Math.floor((loopDate-new Date(2026,2,24))/86400000)%3===0,isSpecialDay=dayOfWeek===2||dayOfWeek===6,isWeekOne=Math.floor((loopDate-new Date(2026,3,6))/(7*86400000))%2===0,hasDrill=Math.floor((loopDate-new Date(2026,3,6))/86400000)%2!==0;
        let redContent=hasRed?"<span class='red'>"+text.yes+"</span> / ":text.no;
        if(dayOfWeek===6)redContent+=" / <span class='green'>"+(hasRed?text.dispatchAll:text.dispatchSaved)+"</span>";else if(hasRed)redContent+="<span class='red'>"+text.save+"</span>";
        let mainEvent="";if(isWeekOne){if(dayOfWeek>=3&&dayOfWeek<=5)mainEvent=text.zombie;else if(dayOfWeek===0)mainEvent=text.boss;}else{if(dayOfWeek>=3&&dayOfWeek<=5)mainEvent=text.vanguard;else if(dayOfWeek===0)mainEvent=text.doomsday;}
        let eventDisplay=mainEvent||text.none;if(hasDrill)eventDisplay+=" / "+text.drill;
        const notes=[];if([1,3,5].includes(dayOfWeek))notes.push(text.exp);if(dayOfWeek===0)notes.push(text.shop);if([0,2,4].includes(dayOfWeek))notes.push(text.radar);if(dayOfWeek===0)notes.push(text.mine);
        let row="<strong>"+loopDate.toLocaleDateString(GetV2Language(),{month:"2-digit",day:"2-digit",weekday:"long"})+"</strong>"+"<br>└ "+text.red+"："+redContent+"<br>└ "+text.truck+"：<span class='"+(isSpecialDay?"gold":"purple")+"'>"+(isSpecialDay?text.ur:text.ssr)+"</span>"+"<br>└ "+text.event+"：<span class='event-text'>"+eventDisplay+"</span>";
        if(notes.length>0)row+="<br>└ "+text.note+"：<span class='note-text'>"+notes.join(" / ")+"</span>";
        if(dayOfWeek===6)row+="<br>└ 🛡️ <span class='shield-alert'>"+text.on+"</span>";else if(dayOfWeek===0)row+="<br>└ 🛡️ <span class='shield-alert'>"+text.off+"</span>";
        strategyHtml+=index===0?"<div class='today-row'>"+row+"</div>":row;if(index<6)strategyHtml+="<hr>";
    }
    document.getElementById("strategy").innerHTML=strategyHtml;
}

document.addEventListener("DOMContentLoaded",function(){RenderStrategy();LoadDuty();LoadTrain();});
document.addEventListener("sunriseLanguageChanged",function(){RenderStrategy();LoadDuty();LoadTrain();});

const R4ActivityLabels={
    "zh-TW":{title:"R4 活動紀錄",account:"帳號",login:"最後登入",maintenance:"最後維護",zone:"時間皆為 UTC+8",signIn:"請以 R4 / Admin 帳號登入後查看。",link:"前往內務登入",loading:"載入中…",failed:"活動紀錄讀取失敗。",history:"舊資料僅顯示可追溯的維護時間。"},
    en:{title:"R4 Activity",account:"Account",login:"Last login",maintenance:"Last maintenance",zone:"All times are UTC+8",signIn:"Sign in as R4 or Admin to view.",link:"Go to internal sign in",loading:"Loading…",failed:"Unable to load activity.",history:"Historical maintenance times are shown when attributable records exist."},
    vi:{title:"Hoạt động R4",account:"Tài khoản",login:"Đăng nhập gần nhất",maintenance:"Chỉnh sửa gần nhất",zone:"Thời gian theo UTC+8",signIn:"Đăng nhập R4 / Admin để xem.",link:"Đăng nhập nội bộ",loading:"Đang tải…",failed:"Không thể tải hoạt động.",history:"Dữ liệu cũ chỉ hiển thị khi xác định được người chỉnh sửa."},
    ja:{title:"R4 活動記録",account:"アカウント",login:"最終ログイン",maintenance:"最終更新",zone:"時刻はすべて UTC+8",signIn:"R4 / Admin でログインしてください。",link:"内部ログインへ",loading:"読み込み中…",failed:"活動記録を読み込めません。",history:"過去の更新時刻は記録から確認できる場合のみ表示します。"}
};
Object.assign(R4ActivityLabels,{"zh-CN":{"title":"R4 活动记录","account":"账号","login":"最后登录","maintenance":"最后维护","zone":"时间均为 UTC+8","signIn":"请以 R4 / Admin 账号登录后查看。","link":"前往内务登录","loading":"加载中…","failed":"活动记录读取失败。","history":"旧数据仅显示可追溯的维护时间。"},"zh-HK":{"title":"R4 活動紀錄","account":"帳號","login":"最後登入","maintenance":"最後維護","zone":"時間均為 UTC+8","signIn":"請以 R4 / Admin 帳號登入後查看。","link":"前往內務登入","loading":"載入中…","failed":"活動紀錄讀取失敗。","history":"舊資料僅顯示可追溯的維護時間。"},"th":{"title":"ประวัติกิจกรรม R4","account":"บัญชี","login":"เข้าสู่ระบบล่าสุด","maintenance":"แก้ไขล่าสุด","zone":"เวลาทั้งหมดเป็น UTC+8","signIn":"เข้าสู่ระบบด้วยบัญชี R4 / Admin เพื่อดู","link":"ไปยังหน้าเข้าสู่ระบบภายใน","loading":"กำลังโหลด…","failed":"ไม่สามารถโหลดประวัติกิจกรรมได้","history":"แสดงเวลาแก้ไขย้อนหลังเมื่อมีข้อมูลระบุผู้แก้ไข"},"id":{"title":"Aktivitas R4","account":"Akun","login":"Login terakhir","maintenance":"Perubahan terakhir","zone":"Semua waktu UTC+8","signIn":"Masuk sebagai R4 / Admin untuk melihat.","link":"Ke halaman login internal","loading":"Memuat…","failed":"Aktivitas gagal dimuat.","history":"Waktu perubahan lama ditampilkan jika pelakunya dapat diketahui."},"ms":{"title":"Aktiviti R4","account":"Akaun","login":"Log masuk terakhir","maintenance":"Penyelenggaraan terakhir","zone":"Semua masa UTC+8","signIn":"Log masuk sebagai R4 / Admin untuk melihat.","link":"Ke halaman log masuk dalaman","loading":"Memuatkan…","failed":"Aktiviti gagal dimuatkan.","history":"Masa penyelenggaraan lama dipaparkan jika akaun dapat dikenal pasti."},"fil":{"title":"Aktibidad ng R4","account":"Account","login":"Huling pag-login","maintenance":"Huling pagbabago","zone":"Lahat ng oras ay UTC+8","signIn":"Mag-login bilang R4 / Admin para makita.","link":"Pumunta sa internal na pag-login","loading":"Naglo-load…","failed":"Hindi ma-load ang aktibidad.","history":"Ipinapakita ang lumang oras ng pagbabago kapag matukoy ang gumawa."},"hi":{"title":"R4 गतिविधि","account":"खाता","login":"अंतिम लॉगिन","maintenance":"अंतिम रखरखाव","zone":"सभी समय UTC+8 में हैं","signIn":"देखने के लिए R4 / Admin के रूप में लॉगिन करें।","link":"आंतरिक लॉगिन पर जाएँ","loading":"लोड हो रहा है…","failed":"गतिविधि लोड नहीं हो सकी।","history":"पुराने रखरखाव का समय तभी दिखता है जब खाता ज्ञात हो।"},"ur":{"title":"R4 سرگرمی","account":"اکاؤنٹ","login":"آخری لاگ اِن","maintenance":"آخری ترمیم","zone":"تمام اوقات UTC+8 میں ہیں","signIn":"دیکھنے کے لیے R4 / Admin کے طور پر لاگ اِن کریں۔","link":"اندرونی لاگ اِن پر جائیں","loading":"لوڈ ہو رہا ہے…","failed":"سرگرمی لوڈ نہیں ہو سکی۔","history":"پرانے ریکارڈ میں ترمیم کا وقت صرف معلوم اکاؤنٹ کے لیے دکھایا جاتا ہے۔"},"ta":{"title":"R4 செயல்பாடு","account":"கணக்கு","login":"கடைசி உள்நுழைவு","maintenance":"கடைசி மாற்றம்","zone":"அனைத்து நேரங்களும் UTC+8","signIn":"காண R4 / Admin ஆக உள்நுழையவும்.","link":"உள் உள்நுழைவுக்குச் செல்லவும்","loading":"ஏற்றப்படுகிறது…","failed":"செயல்பாட்டை ஏற்ற முடியவில்லை.","history":"பழைய பதிவுகளில் மாற்றிய கணக்கு தெரிந்தால் மட்டும் நேரம் காட்டப்படும்."},"tr":{"title":"R4 Etkinliği","account":"Hesap","login":"Son giriş","maintenance":"Son değişiklik","zone":"Tüm saatler UTC+8","signIn":"Görüntülemek için R4 / Admin olarak giriş yapın.","link":"İç giriş sayfasına git","loading":"Yükleniyor…","failed":"Etkinlik yüklenemedi.","history":"Eski değişiklikler yalnızca işlem yapan hesap belirlenebiliyorsa gösterilir."},"my":{"title":"R4 လုပ်ဆောင်မှုမှတ်တမ်း","account":"အကောင့်","login":"နောက်ဆုံးဝင်ရောက်ချိန်","maintenance":"နောက်ဆုံးပြင်ဆင်ချိန်","zone":"အချိန်အားလုံး UTC+8 ဖြစ်သည်","signIn":"ကြည့်ရန် R4 / Admin အဖြစ် ဝင်ရောက်ပါ။","link":"အတွင်းပိုင်း အကောင့်ဝင်ရန် သွားပါ","loading":"ဖွင့်နေသည်…","failed":"မှတ်တမ်းကို ဖွင့်၍မရပါ။","history":"ယခင်ပြင်ဆင်ချိန်ကို လုပ်ဆောင်သူသိရှိမှသာ ပြသပါသည်။"}});
for(const labels of Object.values(R4ActivityLabels))labels.account="ID";
const R4PresenceText={
    "zh-TW":["最後活動","登入後瀏覽網站會記錄活動時間，頁面可見時約每 5 分鐘更新。"],
    en:["Last activity","While signed in, browsing records activity time about every 5 minutes when the page is visible."],
    vi:["Hoạt động gần nhất","Khi đã đăng nhập, thời gian hoạt động được cập nhật khoảng 5 phút một lần khi trang đang hiển thị."],
    ja:["最終アクティビティ","ログイン中はページ表示時に活動時刻を記録し、表示中は約5分ごとに更新します。"],
    "zh-CN":["最后活动","登录后浏览网站会记录活动时间，页面可见时约每 5 分钟更新。"],
    "zh-HK":["最後活動","登入後瀏覽網站會記錄活動時間，頁面可見時約每 5 分鐘更新。"],
    th:["กิจกรรมล่าสุด","เมื่อเข้าสู่ระบบ เวลาที่ใช้งานจะอัปเดตประมาณทุก 5 นาทีขณะหน้าเว็บแสดงอยู่"],
    id:["Aktivitas terakhir","Saat masuk, waktu aktivitas diperbarui sekitar setiap 5 menit selama halaman terlihat."],
    ms:["Aktiviti terakhir","Apabila log masuk, masa aktiviti dikemas kini kira-kira setiap 5 minit semasa halaman dipaparkan."],
    fil:["Huling aktibidad","Kapag naka-sign in, ina-update ang oras ng aktibidad kada 5 minuto habang nakikita ang pahina."],
    hi:["अंतिम गतिविधि","लॉगिन के बाद पेज दिखाई देने पर गतिविधि का समय लगभग हर 5 मिनट में अपडेट होता है।"],
    ur:["آخری سرگرمی","لاگ اِن ہونے پر صفحہ نظر آتے وقت سرگرمی کا وقت تقریباً ہر 5 منٹ میں اپ ڈیٹ ہوتا ہے۔"],
    ta:["கடைசி செயல்பாடு","உள்நுழைந்த பின் பக்கம் தெரியும் போது செயல்பாட்டு நேரம் சுமார் 5 நிமிடங்களுக்கு ஒருமுறை புதுப்பிக்கப்படும்."],
    tr:["Son etkinlik","Oturum açıkken sayfa görünür durumdaysa etkinlik zamanı yaklaşık 5 dakikada bir güncellenir."],
    my:["နောက်ဆုံးလုပ်ဆောင်မှု","ဝင်ရောက်ထားစဉ် စာမျက်နှာမြင်ရပါက လုပ်ဆောင်ချိန်ကို ၅ မိနစ်ခန့်တိုင်း အပ်ဒိတ်လုပ်သည်။"]
};
for(const [language,values] of Object.entries(R4PresenceText)){
    if(R4ActivityLabels[language]){R4ActivityLabels[language].login=values[0];R4ActivityLabels[language].presenceNote=values[1];}
}
let R4ActivitySequence=0;
async function LoadR4Activity(){
    const byId=id=>document.getElementById(id),card=byId("r4ActivityCard");
    if(!card)return;
    const seq=++R4ActivitySequence;
    const labels=R4ActivityLabels[GetV2Language()]||R4ActivityLabels.en;
    const notice=byId("r4ActivityNotice"),link=byId("r4ActivityLogin"),wrap=byId("r4ActivityWrap"),body=byId("r4ActivityBody"),history=byId("r4ActivityHistory"),note=byId("r4PresenceNote");
    byId("r4ActivityTitle").textContent=labels.title;
    byId("r4ActivityZone").textContent=labels.zone;
    byId("r4AccountHeader").textContent=labels.account;
    byId("r4LoginHeader").textContent=labels.login;
    byId("r4MaintenanceHeader").textContent=labels.maintenance;
    link.textContent=labels.link;
    body.replaceChildren();wrap.hidden=true;history.hidden=true;note.hidden=true;link.hidden=true;notice.textContent=labels.loading;
    const current=()=>seq===R4ActivitySequence;
    try{
        const session=await V2Supabase.auth.getSession();
        if(session.error)throw session.error;
        if(!current())return;
        const user=session.data.session&&session.data.session.user;
        if(!user){notice.textContent=labels.signIn;link.hidden=false;return;}
        const profile=await V2Supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
        if(profile.error)throw profile.error;
        if(!current())return;
        if(!profile.data||!["admin","r4"].includes(profile.data.role)){
            notice.textContent=labels.signIn;link.hidden=false;return;
        }
        const result=await V2Supabase.rpc("get_r4_presence");
        if(result.error)throw result.error;
        if(!current())return;
        const locale=GetV2Language();
        const dateFormat=new Intl.DateTimeFormat(locale,{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
        const relative=new Intl.RelativeTimeFormat(locale,{numeric:"auto"});
        const format=value=>{
            if(!value)return "—";
            const date=new Date(value);
            return Number.isFinite(date.getTime())?dateFormat.format(date):"—";
        };
        for(const row of result.data||[]){
            const tr=document.createElement("tr");
            const values=[row.member_name,format(row.last_seen_at),format(row.last_maintenance_at)];
            const headers=[labels.account,labels.login,labels.maintenance];
            values.forEach((value,index)=>{
                const td=document.createElement("td");td.dataset.label=headers[index];
                if(index===1&&row.last_seen_at&&value!=="—"){
                    const elapsed=Math.max(0,Date.now()-new Date(row.last_seen_at).getTime());
                    if(elapsed<86400000){
                        const unit=elapsed<3600000?"minute":"hour";
                        const amount=Math.floor(elapsed/(unit==="minute"?60000:3600000));
                        td.textContent=relative.format(-amount,unit);
                        const detail=document.createElement("small");detail.className="r4-activity-timestamp";detail.textContent=value;td.appendChild(detail);
                    }else td.textContent=value;
                }else td.textContent=value||"—";
                tr.appendChild(td);
            });
            body.appendChild(tr);
        }
        notice.textContent="";wrap.hidden=false;history.textContent=labels.history;history.hidden=false;
        note.textContent=labels.presenceNote||R4PresenceText.en[1];note.hidden=false;
    }catch(error){
        if(current()){console.error("LoadR4Activity failed:",error);notice.textContent=labels.failed;}
    }
}
document.addEventListener("DOMContentLoaded",()=>{
    if(!document.getElementById("r4ActivityCard"))return;
    LoadR4Activity();
    V2Supabase.auth.onAuthStateChange(()=>{setTimeout(LoadR4Activity,0);});
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)LoadR4Activity();});
    setInterval(()=>{if(!document.hidden)LoadR4Activity();},300000);
});
document.addEventListener("sunriseLanguageChanged",LoadR4Activity);
document.addEventListener("sunriseActivityRecorded",LoadR4Activity);
