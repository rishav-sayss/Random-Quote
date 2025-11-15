let blockquote = document.querySelector("blockquote")
let span = document.querySelector("span")
let  btn1 = document.querySelector(".btn1")
let  btn2 = document.querySelector(".btn2")

let api = "https://dummyjson.com/quotes/random";
 async function qutes(api){
    let getapi = await fetch(api);
    let convert = await getapi.json();
     blockquote.innerHTML = convert.quote
      span.innerHTML = convert.author
 }
 btn1.addEventListener("click", ()=>{
    qutes(api)
 })
  btn1.addEventListener("mouse", ()=>{
    btn1.style.backgroundColor = "#333"
 })
 btn2.addEventListener("click",tweet)
 function tweet(){
   window.open("https://twitter.com/intent/tweet?text="+  blockquote.innerHTML+"...Author" +span.innerHTML ,"Tweet window","width=600,height=300")
 }
