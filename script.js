let canvas = document.querySelector('.circle');
let circle = canvas.getContext("2d");
let canvasColor = 'black'

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;



canvas.addEventListener("click", function(e) {

  
    let x = e.clientX;
    let y = e.clientY;


    circle.beginPath();
    circle.arc(x, y, 50, 0, Math.PI * 2);
    circle.fillStyle = canvasColor;
    circle.fill();
    circle.closePath();

});

let red = document.querySelector('.red')

red.addEventListener("click", function(e){

canvasColor = 'red'

})

let blue = document.querySelector('.blue')

blue.addEventListener("click", function(e){

canvasColor = 'blue'

})

let green = document.querySelector('.green')

green.addEventListener("click", function(e){

canvasColor = 'green'

})