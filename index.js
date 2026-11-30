let title = document.querySelector('#card-title');
title.textContent = 'Generate a random password';
let hint = document.querySelector('#hint');
hint.textContent = 'Never use an insecure password again';


const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T",
    "U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s",
    "t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$",
    "%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let password1 = document.getElementById('password1');
let password2 = document.getElementById('password2');
function getRandomPassword(){
    let maxLength = 15;
    let password1value = ''
    let password2value = ''
    
    for(let i = 0; i < maxLength; i++){
        let character = characters[Math.floor(Math.random() * characters.length)];
        let character2 = characters[Math.floor(Math.random() * characters.length)];
       
        password1value  += character;
        password2value += character2
       
    }

    password1.textContent = password1value
    password2.textContent = password2value
    
}