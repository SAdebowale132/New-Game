'use strict'

// Handling click events with addEventListener

let secretNumber = Number(Math.trunc(Math.random()* 20) + 1);
let score = 20;
let highscore = 0;




document.querySelector('#checkButton').addEventListener('click', function() {
    const guess = Number(document.querySelector('#guessInput').value);
    console.log(guess, typeof guess);

    
    if (!guess) {
        document.querySelector('.message').textContent = 'No Number';
    } else if (guess === secretNumber) {
        document.querySelector('.message').textContent = 'Correct Number!';

        document.querySelector('#secretNumber').textContent = secretNumber;

        document.querySelector('.container').style.backgroundColor = '#234bcd';

        document.querySelector('.number').style.width = '220px';

        if (score > highscore) {
            highscore = score;
            document.querySelector('#highScore').textContent = highscore;
        }

       

    } else if (guess > secretNumber) {
        if (score > 0) {
            document.querySelector('.message').textContent = 'Too high!'
            score--;
             document.querySelector('#score').textContent = score;
        } else {
            document.querySelector('.message').textContent = 'You Lost the game!';
            document.querySelector('#score').textContent = 0;

        }
        
    } else if (guess < secretNumber) {
        if (score > 0) {
            document.querySelector('.message').textContent = 'Too low!'
            document.querySelector('#score').textContent = score;
            score--;
            
        }  else {
            document.querySelector('.message').textContent = 'You Lost the game!';
            document.querySelector('#score').textContent = 0;
        }
        
    } 

})

document.querySelector('#againButton').addEventListener('click', function() {
    
    secretNumber = Number(Math.trunc(Math.random()* 20) + 1);

    document.querySelector('#guessInput').value = '' ;
    score = 20;
    document.querySelector('.message').textContent = 'Start Guessing...';
    document.querySelector('#score').textContent = score;
    document.querySelector('#secretNumber').textContent = '?';
    document.querySelector('.number').style.width = '110px';
    document.querySelector('.container').style.backgroundColor = 'rgb(17, 30, 81)';

})