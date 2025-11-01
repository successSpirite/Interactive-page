const ULs = document.querySelector(".ul");
const Lis = ULs.querySelectorAll("li");
const Wrapper = document.querySelector(".wrapper");
const WrapThanks = document.querySelector(".wrap-thanks");

const Submit = document.querySelector(".Submit");
const spanNum = document.getElementById("spanNum");


let seclectedNumber = null;


const numbers = [1, 2, 3, 4, 5];

Lis.forEach((li)=>{
  li.addEventListener("click", ()=>{
    const clickNumber = Number(li.textContent.trim());
    //check if number exist in the array
    if (numbers.includes(clickNumber)) {
     // console.log("matched number is :", clickNumber);
        seclectedNumber = clickNumber;
    }


});

});
 
  Submit.addEventListener("click", ()=>{

  if (seclectedNumber !== null) {
     Wrapper.style.display = "none";
    WrapThanks.style.display = "flex";
    spanNum.textContent = `${seclectedNumber}`;
    
  } else {
    alert ("you need to select a number first");
    
  }
  

});