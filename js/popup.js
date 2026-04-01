let imgs = document.querySelectorAll("#gllry .imgs");
let nxt = document.getElementById("next1");
let prv = document.getElementById("prev1");
let box = document.getElementById("box-model");
let cntr = document.getElementById("controls");
let close = document.getElementById("close");
console.log(imgs);


let newArray = []

for(let i = 0 ; i<imgs.length;i++){
    newArray.push(imgs[i]);
}
console.log(newArray,"kkk");


let indx = 0;

function show(index){
    cntr.style.backgroundImage = `url(${newArray[index].src})`
}


for(let j = 0 ; j<newArray.length;j++){

    (function (j){

        newArray[j].addEventListener("click", 
            () => {
            box.style.display = "flex";
            indx =j
            show(indx)
        }
        
    )
    }
)(j)

}



nxt.addEventListener('click',
    ()=>{
        indx++;
        if(indx === newArray.length){
            indx=0;
        } 
        show(indx);
    });

prv.addEventListener('click',
    ()=>{
        indx--;
        if(indx < 0){
            indx = newArray.length - 1;
        }
        show(indx)
    });





close.addEventListener("click",
    ()=>{
        box.style.display = "none";
    }
)

// box.addEventListener("click",
//     ()=>{
//         box.style.display = "none";
//     }
// )

