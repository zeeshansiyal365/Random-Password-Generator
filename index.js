const generateBtnEl = document.getElementById("Generate-btn");
const inputEl = document.getElementById("input");
const copyIcon = document.querySelector(".bi-copy");
const alertEl = document.querySelector(".alert");
inputEl.value = localStorage.getItem("password");
localStorage.getItem("password")

generateBtnEl.addEventListener("click" , () => {
    passwordGenerate()
});
copyIcon.addEventListener("click" , () => {
   copyPassword() 
})
function copyPassword(){
    if(inputEl.value){
          alertEl.classList.remove("active");
  setTimeout(() => {
    alertEl.classList.add("active");
  }, 2000)
    }
  
}


function passwordGenerate(){
const charecter = "qwerty1234567@#$%^&*";
let password = "";
const passwordLength = 14;
for (let index = 0; index < passwordLength; index++) {
const randomNum = Math.floor(Math.random( ) * charecter.length);
const strongPassword = charecter.substring(randomNum , randomNum + 1);
password += strongPassword; 
}
inputEl.value = password; 
alertEl.innerText = password + "  - Copied!";
inputEl.select();
navigator.clipboard.writeText(inputEl.value);
inputEl.value = password;


  localStorage.setItem("password", password); 
}