
let cards = [];

fetch('cards.json')
.then(r=>r.json())
.then(data=>{
cards = data;
});

function drawCard(){

if(cards.length===0){
alert("กำลังโหลดข้อมูลไพ่");
return;
}

let r = Math.floor(Math.random()*cards.length);
let card = cards[r];

document.getElementById("title").innerText =
card.id + ") " + card.title;

document.getElementById("content").innerText =
card.text;

}
