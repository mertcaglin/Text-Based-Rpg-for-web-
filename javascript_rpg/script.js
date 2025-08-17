let xp=0;
let health=98;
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
    },
    {
        name: "fight",
        "button text": ["Attack", "Dodge", "Run Away"],
        "button functions":[attack, dodge, runAway],
        text:"You are fighting a monster!"
    },
    {
        name: "kill monster",
        "button text": ["Go to Town", "Go to Store", "Go to Cave"],
        "button functions":[goTown, goStore, goCave],
        text:"You defeated the monster! You gained some gold and experience."
    },
    {
        name: "lose",
        "button text": ["Replay", "Replay", "Replay"],
        "button functions":[restart, restart, restart],
        text:"You have been defeated!"
    }
];

const weapons = [
    {
        name:"puny stick",
        damage:5
    },
    {
        name:"dull dagger",
        damage:10
    },
    {
        name:"heavy club",
        damage:15
    },
    {
        name: "soldiers sword",
        damage: 20
    }
]


const monsters = [
    {
        name: "slime",
        level: 2,
        health: 30
    },
    {
        name: "skeleton",
        level: 8,
        health: 60
    },
    {
        name: "dragon",
        level: 20,
        health: 300
    }
];

// initialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;




function update(location){
    monsterStats.style.display = "none";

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
    if(currentWeapon ==  weapons.length - 1){
        text.innerText = "There isn't any better weapon available.";
        button2.innerText = "Sell weapon for 15 Gold";
        button2.onclick = sellWeapon;
    }

    else if(gold >= 30){
        gold -= 30;
        currentWeapon++;
        text.innerText = "You bought the " + weapons[currentWeapon].name + "!";
        inventory.push(weapons[currentWeapon].name);
        text.innerText += "  In your inventory you have: " + inventory;
        goldText.innerText = gold; 
    }
    
    else {
        text.innerText = "You don't have enough gold";
    }
}

function sellWeapon(){
    if(currentWeapon > 0){
        gold += 15;
        text.innerText = "You sold your " + weapons[currentWeapon].name + " for 15 gold!";
        inventory.pop();
        currentWeapon--;
        goldText.innerText = gold;
        text.innerText += "  In your inventory you have: " + inventory;
    } else {
        text.innerText = "You don't have a weapon to sell!";
    }

}


function goCave(){
    update(locations[2]);
}

function fightSlime(){
    fighting = 0;
    goFight();
}
function fightSkeleton(){
    fighting = 1;
    goFight();
}

function fightDragon(){
    fighting = 2;
    goFight();
}

function goFight(){
    update(locations[3]);
    monsterHealth = monsters[fighting].health;
    monsterStats.style.display = "block";
    monsterName.innerText = monsters[fighting].name;
    monsterHealthText.innerText = monsterHealth;
}

function attack(){
    text.innerText = "The " + monsters[fighting].name + " attacks.";
    text.innerText += " You attack with " + weapons[currentWeapon].name + ".";
    health -= monsters[fighting].level;
    monsterHealth -= weapons[currentWeapon].damage + Math.floor(Math.random() * xp) + 1;
    monsterHealthText.innerText = monsterHealth;
    healthText.innerText = health;

    if(health <= 0){
        lose();
    }
    else if(monsterHealth <= 0){
        if(fighting === 2){
            winGame();
        }
        else{
            defeatMonster();
        }
    }
}

function dodge(){
    text.innerText = "You dodge the attack!";
}

function runAway(){


}

function defeatMonster(){
    gold += Math.floor(monsters[fighting].level * 6.7);
    xp += monsters[fighting].level;
    goldText.innerText = gold;
    xpText.innerText = xp;
    update(locations[4]);
}

function lose(){
    update(locations[5]);
}

function restart(){
    xp = 0;
    gold = 50;
    health = 100;
    inventory = ["puny stick"];
    currentWeapon = 0;

    goldText.innerText = 0;
    xpText.innerText = 0;
    healthText.innerText = 100;

    goTown();
}

function winGame(){
    text.innerText = "You defeated the dragon! You win!";
    button1.style.display = "none";
    button2.style.display = "none";
    button3.style.display = "none";
}
