let body = document.body;
let btn = document.getElementById("toggle")
let sky = document.getElementById("sky")

function updateView(){
    if(body.classList.contains('night')){
        btn.textContent = "night"
        sky.textContent = "🌛"
    }else {
        btn.textContent = "Light"
        sky.textContent = "🌞"
    }
}
btn.addEventListener("click", () => {
    body.classList.toggle('night');
    updateView();
});

updateView();