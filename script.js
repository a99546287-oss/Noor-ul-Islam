// =====================================
// NOOR-UL-ISLAM
// script.js
// Part 1
// =====================================

// Greeting

function updateGreeting() {

const greet = document.getElementById("greet");

if (!greet) return;

const hour = new Date().getHours();

if (hour < 12) {

greet.innerHTML = "🌅 Good Morning";

}

else if (hour < 17) {

greet.innerHTML = "☀ Good Afternoon";

}

else {

greet.innerHTML = "🌙 Good Evening";

}

}

updateGreeting();

// ==============================
// Digital Clock
// ==============================

function updateClock() {

const clock = document.getElementById("clock");

if (!clock) return;

const now = new Date();

clock.innerHTML = now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

// ==============================
// Tasbeeh Counter
// ==============================

let count = 0;

function increase(){

count++;

const counter = document.getElementById("count");

if(counter){

counter.innerHTML = count;

}

}

function reset(){

count = 0;

const counter = document.getElementById("count");

if(counter){

counter.innerHTML = count;

}

}

// ==============================
// Scroll To Top
// ==============================

const topBtn = document.getElementById("topBtn");

window.onscroll = function(){

if(!topBtn) return;

if(document.documentElement.scrollTop > 200){

topBtn.style.display = "block";

}

else{

topBtn.style.display = "none";

}

};

function topFunction(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}
// ==============================
// Dark Mode
// ==============================

function changeMode(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

}

else{

localStorage.setItem("theme","light");

}

}

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

}

// ==============================
// Random Islamic Quotes
// ==============================

const quotes=[

"Indeed, Allah is with the patient. (2:153)",

"And Allah is the Best of Providers. (62:11)",

"Verily, with hardship comes ease. (94:6)",

"Remember Allah and He will remember you. (2:152)",

"Allah loves those who trust Him."

];

function newQuote(){

const box=document.getElementById("quote");

if(!box) return;

const random=Math.floor(Math.random()*quotes.length);

box.innerHTML=quotes[random];

}

newQuote();

// ==============================
// Notification
// ==============================

function notify(message){

const box=document.createElement("div");

box.innerHTML=message;

box.style.position="fixed";

box.style.top="20px";

box.style.right="20px";

box.style.background="#0f766e";

box.style.color="#fff";

box.style.padding="15px";

box.style.borderRadius="10px";

box.style.zIndex="9999";

box.style.boxShadow="0 5px 20px rgba(0,0,0,.3)";

document.body.appendChild(box);

setTimeout(()=>{

box.remove();

},3000);

}

// ==============================
// Welcome Message
// ==============================

window.onload=function(){

notify("🕌 Welcome To Noor-ul-Islam");

};

// ==============================
// Loader
// ==============================

const loader=document.getElementById("loader");

if(loader){

window.addEventListener("load",function(){

loader.style.display="none";

});

}
// ==============================
// Prayer Times
// ==============================

async function getPrayer() {

const cityBox = document.getElementById("city");

if (!cityBox) return;

const city = cityBox.value;

try {

const response = await fetch(
`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Pakistan`
);

const data = await response.json();

const timings = data.data.timings;

document.getElementById("fajr").innerHTML = timings.Fajr;
document.getElementById("dhuhr").innerHTML = timings.Dhuhr;
document.getElementById("asr").innerHTML = timings.Asr;
document.getElementById("maghrib").innerHTML = timings.Maghrib;
document.getElementById("isha").innerHTML = timings.Isha;

}

catch(error){

console.log(error);

notify("❌ Prayer Times Load Failed");

}

}

const citySelect = document.getElementById("city");

if(citySelect){

citySelect.addEventListener("change",getPrayer);

getPrayer();

}

// ==============================
// Hijri Date
// ==============================

async function getHijriDate(){

const box = document.getElementById("hijriDate");

if(!box) return;

try{

const response = await fetch(

"https://api.aladhan.com/v1/gToH"

);

const data = await response.json();

const hijri = data.data.hijri;

box.innerHTML =
`${hijri.day} ${hijri.month.en} ${hijri.year} AH`;

}

catch(error){

console.log(error);

box.innerHTML = "Hijri Date Not Available";

}

}

getHijriDate();

// ==============================
// Progress Bar
// ==============================

window.addEventListener("scroll",function(){

const progress = document.getElementById("progress");

if(!progress) return;

const total =
document.documentElement.scrollHeight -
window.innerHeight;

const current =
window.scrollY;

const percent =
(current / total) * 100;

progress.style.width =
percent + "%";

});
// ==============================
// Image Slider
// ==============================

const images = [

"images/slide1.jpg",

"images/slide2.jpg",

"images/slide3.jpg",

"images/slide4.jpg"

];

let currentSlide = 0;

const slider = document.getElementById("slider");

function showSlide(){

if(!slider) return;

slider.src = images[currentSlide];

}

function nextSlide(){

currentSlide++;

if(currentSlide >= images.length){

currentSlide = 0;

}

showSlide();

}

function previousSlide(){

currentSlide--;

if(currentSlide < 0){

currentSlide = images.length - 1;

}

showSlide();

}

if(slider){

showSlide();

setInterval(nextSlide,3000);

}

// ==============================
// Popup System
// ==============================

function showPopup(title,message){

const overlay = document.createElement("div");

overlay.style.position="fixed";
overlay.style.top="0";
overlay.style.left="0";
overlay.style.width="100%";
overlay.style.height="100%";
overlay.style.background="rgba(0,0,0,.6)";
overlay.style.display="flex";
overlay.style.justifyContent="center";
overlay.style.alignItems="center";
overlay.style.zIndex="99999";

const popup = document.createElement("div");

popup.style.background="#fff";
popup.style.padding="25px";
popup.style.borderRadius="12px";
popup.style.width="350px";
popup.style.maxWidth="90%";
popup.style.textAlign="center";

popup.innerHTML=`
<h2>${title}</h2>
<p>${message}</p>
<button id="closePopup">Close</button>
`;

overlay.appendChild(popup);

document.body.appendChild(overlay);

document.getElementById("closePopup").onclick=function(){

overlay.remove();

};

}

// ==============================
// Auto Welcome Popup
// ==============================

setTimeout(function(){

showPopup(

"🕌 Assalamu Alaikum",

"Welcome To Noor-ul-Islam"

);

},2000);

// ==============================
// Audio Player
// ==============================

const player = document.getElementById("naatPlayer");

function playAudio(){

if(player){

player.play();

}

}

function pauseAudio(){

if(player){

player.pause();

}

}

function stopAudio(){

if(player){

player.pause();

player.currentTime = 0;

}

}
// ==============================
// Save Theme
// ==============================

function saveTheme(theme){

localStorage.setItem("theme",theme);

}

function loadTheme(){

const theme = localStorage.getItem("theme");

if(theme==="dark"){

document.body.classList.add("dark");

}

}

loadTheme();

// ==============================
// Visitor Counter
// ==============================

let visitors = localStorage.getItem("visitors");

if(visitors==null){

visitors=0;

}

visitors++;

localStorage.setItem("visitors",visitors);

const visitorBox=document.getElementById("visitors");

if(visitorBox){

visitorBox.innerHTML=visitors;

}

// ==============================
// Copy Text
// ==============================

function copyText(id){

const element=document.getElementById(id);

if(!element) return;

navigator.clipboard.writeText(element.innerText);

notify("✅ Copied Successfully");

}

// ==============================
// Search
// ==============================

function searchText(){

const input=document.getElementById("search");

if(!input) return;

const value=input.value.toLowerCase();

const sections=document.querySelectorAll("section");

sections.forEach(section=>{

const text=section.innerText.toLowerCase();

if(text.includes(value)){

section.style.display="block";

}

else{

section.style.display="none";

}

});

}

// ==============================
// Keyboard Shortcuts
// ==============================

document.addEventListener("keydown",function(e){

if(e.key==="Home"){

topFunction();

}

if(e.key==="Escape"){

const popup=document.querySelector("#closePopup");

if(popup){

popup.click();

}

}

});

// ==============================
// Footer Year
// ==============================

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}
// ==============================
// Online / Offline Status
// ==============================

function updateNetworkStatus(){

if(navigator.onLine){

notify("🌐 Internet Connected");

}

else{

notify("📴 No Internet Connection");

}

}

window.addEventListener("online",updateNetworkStatus);
window.addEventListener("offline",updateNetworkStatus);

// ==============================
// Battery Status
// ==============================

if("getBattery" in navigator){

navigator.getBattery().then(function(battery){

const batteryBox=document.getElementById("battery");

if(batteryBox){

batteryBox.innerHTML=
Math.floor(battery.level*100)+"%";

}

});

}

// ==============================
// Screen Size
// ==============================

const screenBox=document.getElementById("screen");

if(screenBox){

screenBox.innerHTML=
window.innerWidth+" × "+window.innerHeight;

}

// ==============================
// Browser Information
// ==============================

const browserBox=document.getElementById("browser");

if(browserBox){

browserBox.innerHTML=navigator.userAgent;

}

// ==============================
// Current Location
// ==============================

function getLocation(){

if(!navigator.geolocation){

notify("❌ Location Not Supported");

return;

}

navigator.geolocation.getCurrentPosition(

function(position){

const lat=document.getElementById("latitude");
const lng=document.getElementById("longitude");

if(lat){

lat.innerHTML=position.coords.latitude.toFixed(6);

}

if(lng){

lng.innerHTML=position.coords.longitude.toFixed(6);

}

},

function(){

notify("❌ Location Permission Denied");

}

);

}

// ==============================
// Window Resize
// ==============================

window.addEventListener("resize",function(){

const size=document.getElementById("screen");

if(size){

size.innerHTML=
window.innerWidth+" × "+window.innerHeight;

}

});

// ==============================
// Page Loaded
// ==============================

console.log("✅ Noor-ul-Islam Loaded Successfully");
// ==============================
// Favorite System
// ==============================

const favoriteBtn = document.getElementById("favoriteBtn");

if(favoriteBtn){

favoriteBtn.addEventListener("click",function(){

const status = localStorage.getItem("favorite");

if(status==="yes"){

localStorage.removeItem("favorite");

favoriteBtn.innerHTML="🤍 Add To Favorites";

notify("Removed From Favorites");

}

else{

localStorage.setItem("favorite","yes");

favoriteBtn.innerHTML="❤️ Added To Favorites";

notify("Saved Successfully");

}

});

if(localStorage.getItem("favorite")==="yes"){

favoriteBtn.innerHTML="❤️ Added To Favorites";

}

}

// ==============================
// Daily Ayah
// ==============================

const ayahs=[

"Indeed, Allah is with the patient. (2:153)",

"Verily, with hardship comes ease. (94:6)",

"And Allah is the Best of Providers. (62:11)",

"So remember Me; I will remember you. (2:152)",

"Allah loves those who trust Him."

];

function randomAyah(){

const ayah=document.getElementById("dailyAyah");

if(!ayah) return;

const random=Math.floor(Math.random()*ayahs.length);

ayah.innerHTML=ayahs[random];

}

randomAyah();

// ==============================
// Daily Hadith
// ==============================

const hadiths=[

"The best among you are those who learn the Quran and teach it.",

"Actions are judged by intentions.",

"Make things easy, do not make them difficult.",

"Allah is kind and loves kindness.",

"Smiling at your brother is charity."

];

function randomHadith(){

const hadith=document.getElementById("dailyHadith");

if(!hadith) return;

const random=Math.floor(Math.random()*hadiths.length);

hadith.innerHTML=hadiths[random];

}

randomHadith();

// ==============================
// Today's Date
// ==============================

const today=document.getElementById("today");

if(today){

today.innerHTML=new Date().toDateString();

}

// ==============================
// Reload Button
// ==============================

function reloadPage(){

location.reload();

}

console.log("✅ Level 8 Part 7 Loaded");
// ==============================
// 99 Names of Allah
// ==============================

const allahNames = [

"Ar-Rahman",
"Ar-Raheem",
"Al-Malik",
"Al-Quddus",
"As-Salam",
"Al-Mu'min",
"Al-Aziz",
"Al-Jabbar",
"Al-Khaliq",
"Al-Ghaffar"

];

function showAllahName(){

const box = document.getElementById("allahName");

if(!box) return;

const random = Math.floor(Math.random()*allahNames.length);

box.innerHTML = allahNames[random];

}

showAllahName();

// ==============================
// Digital Dhikr
// ==============================

let dhikr = 0;

function addDhikr(){

dhikr++;

const box = document.getElementById("dhikr");

if(box){

box.innerHTML = dhikr;

}

localStorage.setItem("dhikr",dhikr);

}

const savedDhikr = localStorage.getItem("dhikr");

if(savedDhikr){

dhikr = Number(savedDhikr);

const box = document.getElementById("dhikr");

if(box){

box.innerHTML = dhikr;

}

}

// ==============================
// Live Search
// ==============================

const search = document.getElementById("search");

if(search){

search.addEventListener("keyup",function(){

const value = this.value.toLowerCase();

document.querySelectorAll(".feature-card").forEach(card=>{

const text = card.innerText.toLowerCase();

card.style.display = text.includes(value) ? "block" : "none";

});

});

}

// ==============================
// Language Switch
// ==============================

function changeLanguage(){

const title = document.getElementById("mainTitle");

if(!title) return;

if(title.innerHTML==="Noor-ul-Islam"){

title.innerHTML="نور الاسلام";

}

else{

title.innerHTML="Noor-ul-Islam";

}

}

// ==============================
// Random Background Color
// ==============================

function randomBackground(){

const colors=[

"#065f46",

"#0f766e",

"#047857",

"#166534",

"#14532d"

];

const random=Math.floor(Math.random()*colors.length);

document.body.style.background=colors[random];

}

console.log("✅ Level 8 Part 8 Loaded");
// ==============================
// 99 Names of Allah
// ==============================

const allahNames = [

"Ar-Rahman",
"Ar-Raheem",
"Al-Malik",
"Al-Quddus",
"As-Salam",
"Al-Mu'min",
"Al-Aziz",
"Al-Jabbar",
"Al-Khaliq",
"Al-Ghaffar"

];

function showAllahName(){

const box = document.getElementById("allahName");

if(!box) return;

const random = Math.floor(Math.random()*allahNames.length);

box.innerHTML = allahNames[random];

}

showAllahName();

// ==============================
// Digital Dhikr
// ==============================

let dhikr = 0;

function addDhikr(){

dhikr++;

const box = document.getElementById("dhikr");

if(box){

box.innerHTML = dhikr;

}

localStorage.setItem("dhikr",dhikr);

}

const savedDhikr = localStorage.getItem("dhikr");

if(savedDhikr){

dhikr = Number(savedDhikr);

const box = document.getElementById("dhikr");

if(box){

box.innerHTML = dhikr;

}

}

// ==============================
// Live Search
// ==============================

const search = document.getElementById("search");

if(search){

search.addEventListener("keyup",function(){

const value = this.value.toLowerCase();

document.querySelectorAll(".feature-card").forEach(card=>{

const text = card.innerText.toLowerCase();

card.style.display = text.includes(value) ? "block" : "none";

});

});

}

// ==============================
// Language Switch
// ==============================

function changeLanguage(){

const title = document.getElementById("mainTitle");

if(!title) return;

if(title.innerHTML==="Noor-ul-Islam"){

title.innerHTML="نور الاسلام";

}

else{

title.innerHTML="Noor-ul-Islam";

}

}

// ==============================
// Random Background Color
// ==============================

function randomBackground(){

const colors=[

"#065f46",

"#0f766e",

"#047857",

"#166534",

"#14532d"

];

const random=Math.floor(Math.random()*colors.length);

document.body.style.background=colors[random];

}

console.log("✅ Level 8 Part 8 Loaded");
// ==============================
// Auto Day / Night Theme
// ==============================

function autoTheme(){

const hour = new Date().getHours();

if(hour >= 18 || hour <= 6){

document.body.classList.add("dark");

}else{

document.body.classList.remove("dark");

}

}

autoTheme();

// ==============================
// Quran Bookmark
// ==============================

function saveBookmark(surah){

localStorage.setItem("lastSurah",surah);

notify("📖 Bookmark Saved");

}

function loadBookmark(){

const last = localStorage.getItem("lastSurah");

if(last){

const box = document.getElementById("bookmark");

if(box){

box.innerHTML = "Last Read: " + last;

}

}

}

loadBookmark();

// ==============================
// Website Visits
// ==============================

let totalVisits = Number(localStorage.getItem("totalVisits")) || 0;

totalVisits++;

localStorage.setItem("totalVisits",totalVisits);

const visitBox = document.getElementById("totalVisits");

if(visitBox){

visitBox.innerHTML = totalVisits;

}

// ==============================
// Loading Complete
// ==============================

window.addEventListener("load",function(){

console.log("✅ Noor-ul-Islam Ready");

});

// ==============================
// Developer Info
// ==============================

console.log("Developer : Abuzar");
console.log("Website : Noor-ul-Islam");
console.log("Version : 1.0");