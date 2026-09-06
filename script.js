/*
let links = document.querySelectorAll('.scroll');
    let targetID; //переменная, в которую запишем id целевого элемента
    links.forEach(function (element) {
        element.addEventListener('click', function (event) {
            event.preventDefault(); //отключить стандартное поведение
            targetID = element.getAttribute('href'); //получить id целевого элемента из атрибута href ссылки
            document.querySelector(targetID).scrollIntoView({ //метод для управления прокруткой
                behavior: 'smoth', //анимация прокрутки auto - резко, smooth - плавно
                block: 'start' //вертикальное выравнивание
            })
        })
    }) */
let score = 0;
let cvs = document.querySelector(".canvas")
let ctx = cvs.getContext("2d")
let cuphead = document.createElement('img')
cuphead.src = "images/cupheadPlayer.png"
let lose = document.createElement('img')
lose.src = "images/lose.jpg"
let caution = document.createElement('img')
caution.src = "images/caution.jpg"
let enemy = document.createElement('img')
enemy.src = "images/enemy.png"
enemyAlive = 1
let attack = document.createElement('img')
attack.src = "images/attack.png"
let attackPressed = 0;
let xPos = 100; 
let yPos = 100;
let xPosEnemy = 500; 
let yPosEnemy = 100;
let speed = 100;
let lives = 3;
let canHit = true; // Флаг, разрешающий попадание
let isRespawning = false; // Флаг, чтобы не начислять очки повторно

window.addEventListener('keydown', function (event){

        if (event.key == 'ArrowLeft' || event.key == 'a' || event.key == 'A') {xPos -= speed}
        if (event.key == 'ArrowRight' || event.key == 'd' || event.key == 'D') {xPos += speed}
        if (event.key == 'ArrowDown' || event.key == 's' || event.key == 'S') {yPos += speed}
        if (event.key == 'ArrowUp' || event.key == 'w' || event.key == 'W') {yPos -= speed}
        if (event.key == 'e' || event.key == 'E') { 
            attackPressed = 1; 
            canHit = true; // Разрешаем попадание при каждом новом нажатии
        }
        if (xPos > 800) {
            xPos = 800
        }
        if (xPos < 0) {
            xPos = 0
        }
        if (yPos > 400) {
            yPos = 400
        }
        if (yPos < 0) {
            yPos = 0
        }
        console.log(enemyAlive)
        console.log(xPosEnemy - xPos, yPosEnemy - yPos)
        console.log(xPos, yPos)
        setTimeout(() => {
            attackPressed = 0
        }, 1000);

        
})


function draw(){
        ctx.clearRect(0,0,1000, 1000)
        if (lives > 0){
            ctx.color = 'black'
            ctx.font = '24px Arial';
            ctx.fillText(` Счет: ${score}`, 100, 100)
            
            ctx.drawImage(cuphead, xPos, yPos);

    
    if (enemyAlive){
        ctx.drawImage(enemy, xPosEnemy, yPosEnemy);
    }
    if(!enemyAlive){
        ctx.drawImage(caution, xPosEnemy, yPosEnemy);
    }
    
    if (attackPressed == 1 && canHit && enemyAlive == 1){ // Проверяем, что враг жив
        ctx.drawImage(attack, xPos + 150, yPos + 105);
        if (xPosEnemy - xPos <= 200 && yPosEnemy - yPos <= 50){
            // Сразу начисляем очки
            score++;
            
            enemyAlive = 0
            canHit = false; // Блокируем повторное попадание
            
            setTimeout(() => {
                // Случайное перемещение врага
                xPosEnemy = Math.round(Math.random() * 1000);
                if (xPosEnemy < 200){
                    xPosEnemy = 200
                }
                else if (xPosEnemy > 600){
                    xPosEnemy = 600 ;
                }
                yPosEnemy = Math.random() * 1000 - 500;
                if (yPosEnemy < 0){
                    yPosEnemy = 0
                }
                else if (yPosEnemy > 300){
                    yPosEnemy = 300 ;
                }
                
                setTimeout(() => {
                    enemyAlive = 1
                    canHit = true; // Разрешаем попадание после появления нового врага
                }, 2000);
                
            }, 2000);
        }
    }
    if (xPosEnemy - xPos < 100 && xPosEnemy - xPos > -1 && yPosEnemy - yPos >= -100
        && yPosEnemy - yPos > -101 && enemyAlive == 1){
        lives -= 1;
        xPos = 100;
        yPos = 100
        // При столкновении сбрасываем canHit, чтобы избежать багов
        canHit = true;
    }
        }
        else {
            score = 0;
            ctx.drawImage(lose, 0, 100)
        }

    window.requestAnimationFrame(draw)
}
draw()
