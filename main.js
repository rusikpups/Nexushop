// Переключение вкладок

function openTab(id){

const categories = document.querySelectorAll(".category");

categories.forEach(category=>{
category.classList.remove("active");
});

document.getElementById(id).classList.add("active");

window.scrollTo({
top:document.querySelector(".shop").offsetTop-80,
behavior:"smooth"
});

}



// Показать все страны

function showCountries(){

const hidden = document.querySelectorAll(".hidden-country");

hidden.forEach(country=>{
country.style.display="block";
});

const button = document.querySelector(".show-btn");

button.style.display="none";

}



// Открываем Stars при загрузке

document.addEventListener("DOMContentLoaded",()=>{

openTab("stars");

});