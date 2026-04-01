// let items = document.querySelector(".offers-of");
// let next = document.getElementById("next");
// let prev = document.getElementById("prev");
// let index = 0;

// function sld(steps){
//     let total = items.children.length;

//     index = (total + index + steps) % total;
//     items.style.transform = `translateX(${-index * 100}%)`;
// }
// next.onclick=()=>{
//     sld(1)
// }
// prev.onclick=()=>{
//     sld(-1)
// }



let items = document.querySelector(".products");
let next = document.getElementById("next");
let prev = document.getElementById("prev");
let index = 0;

let all = [];
for(let i = 0; i<3;i++){
    all.push(items.children[i]);
}

function slide(stp){
    total = all.length;
    index = (total + index + stp) % total;
    items.style.transform = `translateX(${-index * 100}%)`;
}

 next.onclick=()=>{
     slide(1)
 }
prev.onclick=()=>{
     slide(-1)
}
