// ---------------- Fakta Aneh ----------------
const facts=[
"Buaya bisa naik pohon (kadang)",
"Kucing punya 32 otot di setiap telinga",
"Pinguin bisa lompat lebih tinggi dari manusia kalau mau",
"Di Swiss ada hukum aneh tentang keju",
"Orang butuh 7 menit buat tertawa maksimal"
]

function randomFact(){
let f = facts[Math.floor(Math.random()*facts.length)]
document.getElementById("fact").innerText = f
}

// ---------------- Wall of Meme ----------------
const memeUrls=[
"https://i.imgflip.com/30b1gx.jpg",
"https://i.imgflip.com/1bij.jpg",
"https://i.imgflip.com/26am.jpg"
]

function addMeme(){
let container = document.getElementById("memeWall")
let m = document.createElement("img")
m.src = memeUrls[Math.floor(Math.random()*memeUrls.length)]
m.style.width = "80px"
m.style.margin = "5px"
container.appendChild(m)
}

// ---------------- Kotak Emoji ----------------
const emojis=["😂","🗿","😎","🤯","🙃","🤪","🎉"]

function addEmoji(){
let box = document.getElementById("emojiBox")
let e = emojis[Math.floor(Math.random()*emojis.length)]
box.innerText += e
}

// ---------------- Mini Game ----------------
let score = 0
function clickGame(){
score++
document.getElementById("score").innerText = score
}

// ---------------- Confetti ----------------
function confettiFun(){
let confettiContainer = document.getElementById("confetti")
confettiContainer.innerHTML=""
for(let i=0;i<50;i++){
let c = document.createElement("div")
c.innerText = "🎉"
c.style.position="absolute"
c.style.left = Math.random()*100+"%"
c.style.top = Math.random()*100+"%"
c.style.fontSize = (10+Math.random()*20)+"px"
confettiContainer.appendChild(c)
}
}