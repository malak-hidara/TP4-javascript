const number=document.getElementById("number");
const start=document.getElementById("startbtn");
start.addEventListener("click",countdown);
function countdown(){
    let time=number.value;
    setInterval(()=>
        {
            if(time>=0){
             display.textContent = time;
              time--;
            }
        },1000)
}