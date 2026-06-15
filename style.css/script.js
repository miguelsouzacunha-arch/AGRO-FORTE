/* ==========================
   ACORDEÃO
========================== */

const accordionButtons =
document.querySelectorAll(".accordion-btn");

accordionButtons.forEach(button => {

button.addEventListener("click", () => {

const content =
button.nextElementSibling;

if(content.style.maxHeight){

content.style.maxHeight = null;

}else{

content.style.maxHeight =
content.scrollHeight + "px";

}

});

});

/* ==========================
   TAMANHO DA FONTE
========================== */

let currentSize = 16;

document
.getElementById("increaseFont")
.addEventListener("click", () => {

currentSize += 2;

document.documentElement
.style.fontSize = currentSize + "px";

});

document
.getElementById("decreaseFont")
.addEventListener("click", () => {

currentSize -= 2;

if(currentSize < 12) return;

document.documentElement
.style.fontSize = currentSize + "px";

});

/* ==========================
   DARK MODE
========================== */

document
.getElementById("toggleTheme")
.addEventListener("click", () => {

document.body.classList.toggle("dark");

});

/* ==========================
   LEITURA POR VOZ
========================== */

let speech;

document
.getElementById("readPage")
.addEventListener("click", () => {

window.speechSynthesis.cancel();

const content =
document.getElementById("main-content")
.innerText;

speech =
new SpeechSynthesisUtterance(content);

speech.lang = "pt-BR";

window.speechSynthesis.speak(speech);

});

document
.getElementById("stopReading")
.addEventListener("click", () => {

window.speechSynthesis.cancel();

});