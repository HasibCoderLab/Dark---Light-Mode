// let changeModeBtn = document.querySelector("#mode");
// let currenMode = "light";
// changeModeBtn.addEventListener("click",() => {
// if(currenMode === "light"){
//  currenMode = "dark";
//  document.querySelector("body").style.backgroundColor = "black"
// }else{
//     currenMode  = "light";
//     document.querySelector("body").style.backgroundColor = "white"
// }
// console.log(currenMode);

// });


// ================== Dark light mode with classList ===============
let changeModeBtn = document.querySelector("#mode");
let currenMode =  "light" ;
let body = document.querySelector("body");

changeModeBtn.addEventListener("click" , () =>{
    if (currenMode === "light") {
        currenMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light")

    }else{
        currenMode = "light";
        body.classList.add("light")
        body.classList.add("dark")
    }
    console.log(currenMode);
    
})