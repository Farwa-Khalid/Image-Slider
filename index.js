const slides=document.querySelectorAll(".slides img");
let slideindex=0;
let intervalid=null;
initializeslider();

function initializeslider(){
    if(slides.length>0){
slides[slideindex].classList.add("displaySlide");
intervalid=setInterval(nextslide,5000);}
}
function showslide(){
    if(slideindex>=slides.length){
     slideindex=0;
    }
    else if(slideindex<0){
        slideindex=slides.length-1;
    }
slides.forEach(slide=>{
slide.classList.remove("displaySlide");
});
slides[slideindex].classList.add("displaySlide");
}
function prevslide(){
    clearInterval(intervalid);
    slideindex--;
    showslide(slideindex);

}
function nextslide(){
slideindex++;
showslide(slideindex);
}