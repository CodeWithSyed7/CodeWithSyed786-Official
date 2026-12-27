// Mausam Faisla — plain JavaScript, Open-Meteo free data (no key, no signup).
// Faislay andazay hain, guarantee nahi. Har label ke neeche data wali wajah hai.
"use strict";
const codes={0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Fog",51:"Light drizzle",53:"Drizzle",55:"Drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",71:"Light snow",73:"Snow",75:"Heavy snow",80:"Rain showers",81:"Rain showers",82:"Heavy showers",95:"Thunderstorm",96:"Thunderstorm",99:"Thunderstorm"};
const T={
 ur:{title:"Mausam Faisla",sub:"Sirf temperature nahi — aaj ka faisla bhi. Andaza hai, guarantee nahi.",search:"Dekhein",compare:"Do shehar compare",compareBtn:"Compare",feels:"Mehsoos",humidity:"Nami",wind:"Hawa",rainChance:"Barish chance",faisla:"Aaj ka faisla",bike:"Bike / safar",kapray:"Kapray sukhana",ac:"AC / load andaza",bahir:"Bahir ka kaam",theek:"Theek",ehtiyat:"Ehtiyat",mushkil:"Mushkil",halka:"Halka",darmiyana:"Darmiyana",zyada:"Zyada",barishWindow:"Barish window (agle 24 ghantay)",noRain:"Agle 24 ghantay mein barish chance kam hai.",rainIn:"Barish chance taqreeban",hours:"ghantay mein barh sakta hai",days:"5 din",share:"WhatsApp share",copy:"Summary copy",save:"Shehar save",saved:"Save ho gaya",loading:"Mausam load ho raha hai…",notFound:"Shehar nahi mila. Spelling badal kar dekhein.",fail:"Mausam load nahi hua. Internet check karke dobara koshish karein.",retry:"Dobara koshish",cached:"Purana data dikha rahe hain, last updated",updated:"Last updated",bestTime:"Behtareen time",uv:"UV"},
 en:{title:"Weather Decision",sub:"Not just temperature — today's decision too. An estimate, not a guarantee.",search:"Check",compare:"Compare two cities",compareBtn:"Compare",feels:"Feels like",humidity:"Humidity",wind:"Wind",rainChance:"Rain chance",faisla:"Today's decision",bike:"Bike / travel",kapray:"Drying clothes",ac:"AC / load estimate",bahir:"Outdoor work",theek:"OK",ehtiyat:"Caution",mushkil:"Difficult",halka:"Light",darmiyana:"Medium",zyada:"High",barishWindow:"Rain window (next 24 hours)",noRain:"Rain chance is low in the next 24 hours.",rainIn:"Rain chance may rise in about",hours:"hours",days:"5 days",share:"Share on WhatsApp",copy:"Copy summary",save:"Save city",saved:"Saved",loading:"Loading weather…",notFound:"City not found. Try another spelling.",fail:"Could not load weather. Check your internet and try again.",retry:"Retry",cached:"Showing saved data, last updated",updated:"Last updated",bestTime:"Best time",uv:"UV"}
};
let lang=localStorage.getItem("mausam-lang")||"ur";
let last=null; // {place,data,at}
const $=id=>document.getElementById(id);
const msg=$("msg"),result=$("result");
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function t(){return T[lang];}

// --- Pure decision logic (testable) ---
function maxRainNext(hours,n){const s=hours.slice(0,n).map(h=>h.prob||0);return s.length?Math.max(...s):0;}
function decisions(cur,hours){
  const rain6=maxRainNext(hours,6),rain12=maxRainNext(hours,12);
  const wind=cur.wind_speed_10m||0,feels=cur.apparent_temperature??cur.temperature_2m,hum=cur.relative_humidity_2m||0;
  const bike=rain6>=60||wind>=40?"mushkil":(rain6>=30||wind>=25?"ehtiyat":"theek");
  const kapray=rain12>=50||hum>=85?"mushkil":(rain12>=25||hum>=70?"ehtiyat":"theek");
  const ac=feels>=38||(feels>=34&&hum>=60)?"zyada":(feels>=30?"darmiyana":"halka");
  // Best outdoor window: lowest rain+heat score in next 12h, 3h block
  let best=null;
  for(let i=0;i+2<Math.min(hours.length,12);i++){
    const block=hours.slice(i,i+3);
    const score=block.reduce((a,h)=>a+(h.prob||0)+Math.max(0,(h.temp||0)-32)*4+(h.uv||0)*3,0);
    if(!best||score<best.score)best={score,start:block[0].time,end:block[2].time};
  }
  return{bike,kapray,ac,best,rain6,rain12,wind,feels,hum};
}
function rainWindow(hours){
  const idx=hours.findIndex(h=>(h.prob||0)>=50);
  if(idx<0)return null;
  let end=idx;while(end+1<hours.length&&(hours[end+1].prob||0)>=30)end++;
  return{inHours:idx,start:hours[idx].time,end:hours[end].time,peak:maxRainNext(hours.slice(idx,end+1),24)};
}
if(typeof module!=="undefined"&&module.exports){module.exports={decisions,rainWindow,maxRainNext};}

function hourLabel(iso){const d=new Date(iso);return d.toLocaleTimeString(lang==="ur"?"en-GB":"en-GB",{hour:"numeric",hour12:true});}
function applyLang(){
  document.documentElement.lang=lang==="ur"?"ur":"en";
  $("title").textContent=t().title;$("subtitle").textContent=t().sub;
  $("searchBtn").textContent=t().search;$("compareTitle").textContent=t().compare;$("compareBtn").textContent=t().compareBtn;
  $("langBtn").textContent=lang==="ur"?"English":"Roman Urdu";
  $("city").placeholder=lang==="ur"?"Shehar likhein, maslan Jhelum":"Type a city, e.g. Jhelum";
  $("city2").placeholder=lang==="ur"?"Doosra shehar, maslan Lahore":"Second city, e.g. Lahore";
  renderSaved();
  if(last)render(last.place,last.data,last.at);
}
function savedCities(){try{return JSON.parse(localStorage.getItem("mausam-cities")||"[]");}catch(e){return[];}}
function renderSaved(){
  const s=savedCities();
  $("saved").innerHTML=s.map(c=>'<button type="button" data-city="'+esc(c)+'">'+esc(c)+"</button>").join("");
  $("saved").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{$("city").value=b.dataset.city;showWeather(b.dataset.city);}));
}
async function fetchPlace(name){
  const r=await fetch("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(name)+"&count=1&language=en");
  const g=await r.json();
  return g.results&&g.results.length?g.results[0]:null;
}
async function fetchWeather(place){
  const url="https://api.open-meteo.com/v1/forecast?latitude="+place.latitude+"&longitude="+place.longitude+
   "&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m"+
   "&hourly=temperature_2m,precipitation_probability,precipitation,uv_index"+
   "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max"+
   "&forecast_days=5&timezone=auto";
  const r=await fetch(url);if(!r.ok)throw new Error("api");
  return r.json();
}
function nextHours(data){
  const now=Date.now();const out=[];
  const times=data.hourly.time;
  for(let i=0;i<times.length&&out.length<24;i++){
    const ts=new Date(times[i]).getTime();
    if(ts>=now-3600e3)out.push({time:times[i],temp:data.hourly.temperature_2m[i],prob:data.hourly.precipitation_probability?.[i]??0,rain:data.hourly.precipitation?.[i]??0,uv:data.hourly.uv_index?.[i]??0});
  }
  return out;
}
function decisionCard(title,label,reason){
  const cls=label==="theek"||label==="halka"?"good":(label==="mushkil"||label==="zyada"?"bad":"warn");
  return '<div class="decision"><h3>'+esc(title)+'</h3><span class="label '+cls+'">'+esc(t()[label])+'</span><p>'+esc(reason)+"</p></div>";
}
function render(place,data,at){
  const cur=data.current,hours=nextHours(data),d=decisions(cur,hours),rw=rainWindow(hours);
  const rainToday=data.daily.precipitation_probability_max?.[0]??d.rain12;
  const days=data.daily.time.map((date,i)=>{
    const label=new Date(date+"T12:00").toLocaleDateString("en",{weekday:"short"});
    return '<div class="day"><strong>'+label+"</strong><br>"+esc(codes[data.daily.weather_code[i]]||"")+"<br>"+
      Math.round(data.daily.temperature_2m_max[i])+"° / "+Math.round(data.daily.temperature_2m_min[i])+"°<br>"+
      '<span class="muted">'+t().rainChance+" "+Math.round(data.daily.precipitation_probability_max?.[i]??0)+"%</span></div>";
  }).join("");
  const hourly=hours.slice(0,12).map(h=>'<div class="hour'+((h.prob||0)>=50?" rain":"")+'"><strong>'+hourLabel(h.time)+"</strong>"+Math.round(h.temp)+"°<br>"+Math.round(h.prob||0)+"%</div>").join("");
  const summary=place.name+": "+Math.round(cur.temperature_2m)+"°C, "+t().feels+" "+Math.round(d.feels)+"°C, "+t().rainChance+" "+Math.round(rainToday)+"%. "+t().faisla+": "+t().bike+" "+t()[d.bike]+", "+t().kapray+" "+t()[d.kapray]+". — Emanflow Digital Mausam Faisla";
  result.innerHTML=
   '<section class="card"><div class="hero"><div><div class="place">'+esc(place.name)+", "+esc(place.country||"")+'</div>'+
   '<div class="temp">'+Math.round(cur.temperature_2m)+'°C</div><div>'+esc(codes[cur.weather_code]||"Weather")+"</div></div>"+
   '<p class="muted">'+t().feels+" "+Math.round(d.feels)+"°C · "+t().humidity+" "+Math.round(d.hum)+"% · "+t().wind+" "+Math.round(d.wind)+" km/h · "+t().rainChance+" "+Math.round(rainToday)+"%</p></div>"+
   "<h2 style=\"margin-top:20px\">"+t().faisla+"</h2><div class=\"faisla\">"+
   decisionCard(t().bike,d.bike,t().rainChance+" (6h) "+Math.round(d.rain6)+"%, "+t().wind+" "+Math.round(d.wind)+" km/h")+
   decisionCard(t().kapray,d.kapray,t().rainChance+" (12h) "+Math.round(d.rain12)+"%, "+t().humidity+" "+Math.round(d.hum)+"%")+
   decisionCard(t().ac,d.ac,t().feels+" "+Math.round(d.feels)+"°C, "+t().humidity+" "+Math.round(d.hum)+"%")+
   decisionCard(t().bahir,d.best&&d.rain12>=50?"ehtiyat":"theek",d.best?t().bestTime+": "+hourLabel(d.best.start)+" – "+hourLabel(d.best.end):"—")+
   "</div>"+
   "<h2 style=\"margin-top:20px\">"+t().barishWindow+"</h2>"+
   "<p>"+(rw?t().rainIn+" "+rw.inHours+" "+t().hours+" ("+hourLabel(rw.start)+" – "+hourLabel(rw.end)+", "+Math.round(rw.peak)+"%)":t().noRain)+"</p>"+
   '<div class="hourly">'+hourly+"</div>"+
   "<h2 style=\"margin-top:20px\">"+t().days+'</h2><div class="days">'+days+"</div>"+
   '<div class="actions"><a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(summary)+'">'+t().share+'</a>'+
   '<button type="button" class="secondary" id="copyBtn">'+t().copy+'</button>'+
   '<button type="button" class="secondary" id="saveBtn">'+t().save+"</button></div></section>";
  $("updated").textContent=t().updated+": "+new Date(at).toLocaleString();
  const cb=$("copyBtn");if(cb)cb.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(summary);cb.textContent="✓";}catch(e){cb.textContent=summary;}});
  const sb=$("saveBtn");if(sb)sb.addEventListener("click",()=>{const s=savedCities();if(!s.includes(place.name)){s.push(place.name);localStorage.setItem("mausam-cities",JSON.stringify(s.slice(-6)));}renderSaved();sb.textContent=t().saved;});
}
async function showWeather(cityName){
  msg.textContent=t().loading;
  try{
    const place=await fetchPlace(cityName);
    if(!place){msg.textContent=t().notFound;return;}
    const data=await fetchWeather(place);
    const at=Date.now();last={place,data,at};
    try{localStorage.setItem("mausam-cache",JSON.stringify(last));}catch(e){}
    msg.textContent="";render(place,data,at);
  }catch(e){
    const cache=localStorage.getItem("mausam-cache");
    if(cache){try{last=JSON.parse(cache);render(last.place,last.data,last.at);msg.textContent=t().cached+" "+new Date(last.at).toLocaleString();return;}catch(_){}}
    msg.innerHTML=esc(t().fail)+' <button type="button" class="secondary" id="retryBtn">'+esc(t().retry)+"</button>";
    const rb=$("retryBtn");if(rb)rb.addEventListener("click",()=>showWeather(cityName));
  }
}
async function compare(cityName){
  const box=$("compareResult");box.innerHTML='<p class="muted">'+t().loading+"</p>";
  try{
    const place=await fetchPlace(cityName);
    if(!place){box.innerHTML='<p class="muted">'+t().notFound+"</p>";return;}
    const data=await fetchWeather(place);const cur=data.current,hours=nextHours(data),d=decisions(cur,hours);
    const main=last?{place:last.place,cur:last.data.current,d:decisions(last.data.current,nextHours(last.data))}:null;
    const card=(p,c,dd)=>'<div class="decision"><h3>'+esc(p.name)+'</h3><div class="temp" style="font-size:40px">'+Math.round(c.temperature_2m)+'°C</div><p>'+t().feels+" "+Math.round(dd.feels)+"°C · "+t().rainChance+" (12h) "+Math.round(dd.rain12)+"% · "+t().wind+" "+Math.round(dd.wind)+' km/h</p><p>'+t().bike+': <span class="label">'+esc(t()[dd.bike])+"</span></p></div>";
    box.innerHTML='<div class="compare-grid">'+(main?card(main.place,main.cur,main.d):"")+card(place,cur,d)+"</div>";
  }catch(e){box.innerHTML='<p class="muted">'+t().fail+"</p>";}
}
$("form").addEventListener("submit",e=>{e.preventDefault();showWeather($("city").value.trim());});
$("compareForm").addEventListener("submit",e=>{e.preventDefault();const v=$("city2").value.trim();if(v)compare(v);});
$("langBtn").addEventListener("click",()=>{lang=lang==="ur"?"en":"ur";localStorage.setItem("mausam-lang",lang);applyLang();});
applyLang();
showWeather("Jhelum");
