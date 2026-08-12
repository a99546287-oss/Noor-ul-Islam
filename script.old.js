// ===========================
// Noor-ul-Islam JavaScript
// Made by Abuzar
// ===========================

// Digital Tasbeeh

let count = 0;

function increase() {
    count++;
    document.getElementById("count").innerHTML = count;
}

function reset() {
    count = 0;
    document.getElementById("count").innerHTML = count;
}

// ===========================
// Live Clock
// ===========================

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString();

    const clock = document.getElementById("clock");

    if (clock) {
        clock.innerHTML = time;
    }

}

setInterval(updateClock, 1000);

updateClock();

// ===========================
// Greeting
// ===========================

function greeting() {

    let hour = new Date().getHours();

    let text = "";

    if (hour < 12) {

        text = "🌞 Good Morning";

    } else if (hour < 18) {

        text = "☀ Good Afternoon";

    } else {

        text = "🌙 Good Evening";

    }

    let greet = document.getElementById("greet");

    if (greet) {

        greet.innerHTML = text;

    }

}

greeting();
// ===========================
// Scroll To Top
// ===========================

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.body.scrollTop > 200 ||
        document.documentElement.scrollTop > 200) {

        if (topBtn) {
            topBtn.style.display = "block";
        }

    } else {

        if (topBtn) {
            topBtn.style.display = "none";
        }

    }

};

function topFunction() {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

}

// ===========================
// Dark Mode
// ===========================

function changeMode() {

    document.body.classList.toggle("dark-mode");

}

// ===========================
// Islamic Quotes
// ===========================

const quotes = [

"Indeed, Allah is with the patient. (2:153)",

"And whoever puts trust in Allah, He is sufficient for him. (65:3)",

"So remember Me; I will remember you. (2:152)",

"Allah loves those who do good. (2:195)",

"The best among you are those who learn the Quran and teach it."

];

function newQuote() {

    const random = Math.floor(Math.random() * quotes.length);

    const quote = document.getElementById("quote");

    if (quote) {

        quote.innerHTML = quotes[random];

    }

}

newQuote();

// ===========================
// Search
// ===========================

function searchText() {

    let value = document.getElementById("search").value;

    alert("Searching for: " + value);

}
// ===========================
// Loader
// ===========================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(function () {

            loader.style.display = "none";

        }, 1000);

    }

});

// ===========================
// Animated Statistics Counter
// ===========================

function counter(id, target) {

    const element = document.getElementById(id);

    if (!element) return;

    let count = 0;

    const speed = Math.max(10, Math.floor(2000 / target));

    const timer = setInterval(function () {

        count++;

        element.innerHTML = count;

        if (count >= target) {

            clearInterval(timer);

        }

    }, speed);

}

counter("quranCount", 114);
counter("hadithCount", 9);
counter("duaCount", 100);
counter("prayerCount", 5);

// ===========================
// Hijri Date
// ===========================

function updateHijriDate() {

    const hijri = document.getElementById("hijriDate");

    if (!hijri) return;

    const today = new Date();

    hijri.innerHTML =
        today.toLocaleDateString("en-TN-u-ca-islamic", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

}

updateHijriDate();

// ===========================
// Prayer Time Button
// ===========================

function getPrayer() {

    const city = document.getElementById("city");

    if (!city) return;

    alert("Loading Prayer Times for " + city.value);

}

// ===========================
// Welcome Message
// ===========================

console.log("🕌 Noor-ul-Islam Website Loaded Successfully");

// ===========================
// End
// ===========================
fetch("https://api.aladhan.com/v1/timingsByCity?city=Karachi&country=Pakistan")
.then(res => res.json())
.then(data => {

document.getElementById("fajr").innerHTML=data.data.timings.Fajr;

document.getElementById("dhuhr").innerHTML=data.data.timings.Dhuhr;

document.getElementById("asr").innerHTML=data.data.timings.Asr;

document.getElementById("maghrib").innerHTML=data.data.timings.Maghrib;

document.getElementById("isha").innerHTML=data.data.timings.Isha;

});
let city=document.getElementById("city").value;
loader.style.display="flex";
loader.style.display="none";
const verses=[

"Indeed Allah is with the patient.",

"So remember Me, I will remember you.",

"And Allah is the best Planner."

];
const hadith=[

"The best among you learn Quran.",

"Smile is charity.",

"Cleanliness is half of faith."

];
localStorage.setItem("mode","dark");
// Dark Mode

function changeMode(){

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

localStorage.setItem("theme","dark");

}else{

localStorage.setItem("theme","light");

}

}

// Website Open

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark-mode");

}
window.addEventListener("load",function(){

setTimeout(function(){

document.getElementById("loader").style.display="none";

},1000);

});
window.addEventListener("scroll",function(){

let total=document.documentElement.scrollHeight-window.innerHeight;

let progress=(window.scrollY/total)*100;

document.getElementById("progress").style.width=progress+"%";

});
document.getElementById("year").innerHTML=new Date().getFullYear();
fetch("https://api.example.com")

.then(response => response.json())

.then(data => {

console.log(data);

});
async function getData(){

const response=await fetch("https://api.example.com");

const data=await response.json();

console.log(data);

}

getData();
try{

console.log("Success");

}catch(error){

console.log(error);

}
loader.style.display="flex";
loader.style.display="none";
let names=[

"Ali",

"Ahmed",

"Abuzar"

];

names.forEach(function(name){

console.log(name);

});
let student={

name:"Abuzar",

class:9,

country:"Pakistan"

};

console.log(student.name);
document.getElementById("clock");

document.querySelector(".hero");

document.querySelectorAll(".card");
document.getElementById("mode")

.addEventListener("click",changeMode);
setInterval(function(){

console.log("Hello");

},1000);
console.log();

console.warn();

console.error();
localStorage.setItem("name","Abuzar");
let name=localStorage.getItem("name");

console.log(name);
localStorage.removeItem("name");
localStorage.clear();
let student={

name:"Abuzar",

class:9

};

let data=JSON.stringify(student);

console.log(data);
let obj=JSON.parse(data);

console.log(obj.name);
let user={

name:"Abuzar",

country:"Pakistan"

};

let {name,country}=user;

console.log(name);

console.log(country);
let name="Abuzar";

console.log(`Welcome ${name}`);
const hello=()=>{

console.log("Hello");

}
let numbers=[1,2,3];

let result=numbers.map(num=>num*2);

console.log(result);
let numbers=[10,20,30,40];

let result=numbers.filter(num=>num>20);

console.log(result);
let fruits=[

"Apple",

"Mango",

"Orange"

];

console.log(fruits.includes("Mango"));
let user={};

console.log(user?.name);
// ===============================
// Professional Form Validation
// ===============================

const form = document.querySelector(".contact");

if (form) {

form.addEventListener("submit", function (e) {

e.preventDefault();

const name = document.querySelector('input[type="text"]').value.trim();

const email = document.querySelector('input[type="email"]').value.trim();

const message = document.querySelector("textarea").value.trim();

if (name === "") {

alert("Please enter your name.");

return;

}

if (email === "") {

alert("Please enter your email.");

return;

}

if (!email.includes("@")) {

alert("Please enter a valid email.");

return;

}

if (message === "") {

alert("Please write a message.");

return;

}

alert("✅ Message Sent Successfully!");

fetch(`https://api.aladhan.com/v1/timingsByCity?city=Karachi&country=Pakistan`)
.then(response => response.json())
.then(data => {

    const timings = data.data.timings;

    document.getElementById("fajr").innerHTML = timings.Fajr;
    document.getElementById("dhuhr").innerHTML = timings.Dhuhr;
    document.getElementById("asr").innerHTML = timings.Asr;
    document.getElementById("maghrib").innerHTML = timings.Maghrib;
    document.getElementById("isha").innerHTML = timings.Isha;

})
.catch(error => {

    console.log(error);

});
// ===============================
// Noor-ul-Islam Notification
// ===============================

function showNotification(message) {

    const notify = document.createElement("div");

    notify.innerHTML = message;

    notify.style.position = "fixed";
    notify.style.top = "20px";
    notify.style.right = "20px";
    notify.style.background = "#0f766e";
    notify.style.color = "#fff";
    notify.style.padding = "15px 25px";
    notify.style.borderRadius = "10px";
    notify.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
    notify.style.zIndex = "9999";
    notify.style.fontWeight = "bold";

    document.body.appendChild(notify);

    setTimeout(() => {

        notify.remove();

    },3000);

}

// Example

showNotification("🕌 Welcome to Noor-ul-Islam");
// ===============================
// Professional Notification
// ===============================

function notify(type, message) {

    const box = document.createElement("div");

    box.innerHTML = message;

    box.style.position = "fixed";
    box.style.top = "20px";
    box.style.right = "20px";
    box.style.padding = "15px 20px";
    box.style.color = "#fff";
    box.style.borderRadius = "10px";
    box.style.fontSize = "16px";
    box.style.fontWeight = "bold";
    box.style.zIndex = "9999";
    box.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
    box.style.transition = ".3s";

    if(type=="success"){

        box.style.background="#16a34a";

    }else if(type=="error"){

        box.style.background="#dc2626";

    }else if(type=="warning"){

        box.style.background="#f59e0b";

    }else{

        box.style.background="#2563eb";

    }

    document.body.appendChild(box);

    setTimeout(function(){

        box.style.opacity="0";

    },2500);

    setTimeout(function(){

        box.remove();

    },3000);

}
notify("success","✅ Message Sent Successfully");
notify("error","❌ Something Went Wrong");
notify("warning","⚠ Please Fill All Fields");
notify("info","ℹ Welcome To Noor-ul-Islam");
// ===============================
// Professional Popup Modal
// ===============================

function showPopup(title, message) {

    const overlay = document.createElement("div");

    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,.6)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.zIndex = "99999";

    const popup = document.createElement("div");

    popup.style.width = "350px";
    popup.style.maxWidth = "90%";
    popup.style.background = "#fff";
    popup.style.borderRadius = "15px";
    popup.style.padding = "25px";
    popup.style.textAlign = "center";
    popup.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

    popup.innerHTML = `
        <h2 style="color:#0f766e;">${title}</h2>
        <p style="margin:15px 0;">${message}</p>
        <button id="closePopup"
        style="
        padding:10px 20px;
        background:#0f766e;
        color:white;
        border:none;
        border-radius:8px;
        cursor:pointer;
        ">
        Close
        </button>
    `;

    overlay.appendChild(popup);

    document.body.appendChild(overlay);

    document
    .getElementById("closePopup")
    .addEventListener("click",function(){

        overlay.remove();

    });

}
showPopup(
"🕌 Assalamu Alaikum",
"Welcome to Noor-ul-Islam Website"
);
showPopup(
"📖 Hadith",
"The best among you are those who learn the Quran and teach it."
);
showPopup(
"🌙 Ramadan Mubarak",
"May Allah accept your fasting and prayers."
);
// ===============================
// Professional Image Slider
// ===============================

const sliderImages = [

"images/slide1.jpg",
"images/slide2.jpg",
"images/slide3.jpg",
"images/slide4.jpg"

];

let currentSlide = 0;

const slider = document.getElementById("slider");

function showSlide(index){

if(!slider) return;

slider.src = sliderImages[index];

}

function nextSlide(){

currentSlide++;

if(currentSlide >= sliderImages.length){

currentSlide = 0;

}

showSlide(currentSlide);

}

function previousSlide(){

currentSlide--;

if(currentSlide < 0){

currentSlide = sliderImages.length - 1;

}

showSlide(currentSlide);

}

setInterval(nextSlide,3000);
// ===============================
// Professional Audio Player
// ===============================

const audio = document.getElementById("naatPlayer");

function playAudio(){

    if(audio){

        audio.play();

    }

}

function pauseAudio(){

    if(audio){

        audio.pause();

    }

}

function stopAudio(){

    if(audio){

        audio.pause();

        audio.currentTime = 0;

    }

}

function volumeUp(){

    if(audio && audio.volume < 1){

        audio.volume += 0.1;

    }

}

function volumeDown(){

    if(audio && audio.volume > 0){

        audio.volume -= 0.1;

    }

}

function muteAudio(){

    if(audio){

        audio.muted = !audio.muted;

    }

}
// ===============================
// Professional Playlist Player
// ===============================

const playlist = [

"audio/naat1.mp3",

"audio/naat2.mp3",

"audio/naat3.mp3",

"audio/naat4.mp3"

];

let currentTrack = 0;

const player = document.getElementById("naatPlayer");

function loadTrack(){

if(!player) return;

player.src = playlist[currentTrack];

player.load();

}

function playTrack(){

player.play();

}

function pauseTrack(){

player.pause();

}

function nextTrack(){

currentTrack++;

if(currentTrack >= playlist.length){

currentTrack = 0;

}

loadTrack();

playTrack();

}

function previousTrack(){

currentTrack--;

if(currentTrack < 0){

currentTrack = playlist.length-1;

}

loadTrack();

playTrack();

}

function repeatTrack(){

player.loop = !player.loop;

alert(player.loop ? "Repeat ON" : "Repeat OFF");

}

function shuffleTrack(){

currentTrack = Math.floor(Math.random()*playlist.length);

loadTrack();

playTrack();

}

loadTrack();
fetch(...).then(...).then(...)
async function getData(){

const response = await fetch(url);

const data = await response.json();

}
try{

// Code

}
catch(error){

console.log(error);

}
const {Fajr,Dhuhr,Asr} = timings;
const newArray = [...oldArray];
`Welcome ${name}`
const hello = () => {

console.log("Assalamu Alaikum");

}
users.map(user=>{

console.log(user);

});
users.filter(user=>user.age>18);
users.find(user=>user.id==1);
users.forEach(user=>{

console.log(user);

});