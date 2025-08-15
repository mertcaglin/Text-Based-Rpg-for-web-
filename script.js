let xp=0;
let health=100;
let gold=50;
let currentWeapon=0;
let fighting;
let monsterHealth;
let inventory = ["stick"];

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealthText");
const locations = [
    {
        name: "town square",
        "button text": ["Go to Store", "Go to Cave", "Fight Dragon"],
        "button functions":[goStore, goCave, fightDragon],
        text: "Welcome to the town! What would you like to do?"

    },
    {
        name: "store",
        "button text": ["Buy Health (10 Gold)", "Buy Weapon (30 Gold)", "Leave Store"],
        "button functions":[buyHealth, buyWeapon, goTown],
        text:"Welcome to the store! What would you like to buy?"
    },
    {
        name: "cave",
        "button text": ["Fight Slime", "Fight Skeleton", "Leave Cave"],
        "button functions":[fightSlime, fightSkeleton, goTown],
        text:"You enter the cave, you see some monsters."
    }
];

// initialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;




function update(location){
    button1.innerText = location["button text"][0];
    button2.innerText = location["button text"][1];
    button3.innerText = location["button text"][2];

    text.innerText = location.text;

    button1.onclick = location["button functions"][0];
    button2.onclick = location["button functions"][1];
    button3.onclick = location["button functions"][2];
}



function goTown(){
    update(locations[0]);
}

function goStore(){
    update(locations[1]);
}

function buyHealth(){
    if(gold >= 10){
        if(health>=90){
            health = 100;
            gold -= 10;
        }
        else{
        health += 10;
        gold -= 10;
        }
        text.innerText = "You bought 10 health!";
    } else {
        text.innerText = "You don't have enough gold!";
    }

    goldText.innerText = gold;
    healthText.innerText = health;
}

function buyWeapon(){

}


function goCave(){
    update(locations[2]);
}

function fightSlime(){
    console.log("Fighting the slime...");
}
function fightSkeleton(){
    console.log("Fighting the skeleton...");
}

function fightDragon(){
    console.log("Fighting the dragon...");
}






