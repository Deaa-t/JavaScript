console.log("FIND OUT YOUR CHINESE ZODIAC SIGN");
let year = prompt("Enter your year of birth");
let parsedNumber = parseInt(year);
console.log(parsedNumber);
if (Number.isNaN(parsedNumber)) {
    console.log("Please enter a valid number");
} else {
    let result = (parsedNumber - 4) % 12;
    console.log(result);
    if (result === 0) {
        console.log("Your Chinese Zodiac sign is a Rat");
    } else if (result === 1) {
        console.log("Your Chinese Zodiac sign is a Ox");
    } else if (result === 2) {
        console.log("Your Chinese Zodiac sign is a Tiger");
    } else if (result === 3) {
        console.log("Your Chinese Zodiac sign is a Rabbit");
    } else if (result === 4) {
        console.log("Your Chinese Zodiac sign is a Dragon");
    } else if (result === 5) {
        console.log("Your Chinese Zodiac sign is a Snake");
    } else if (result === 6) {
        console.log("Your Chinese Zodiac sign is a Horse");
    } else if (result === 7) {
        console.log("Your Chinese Zodiac sign is a  Goat");
    } else if (result === 8) {
        console.log("Your Chinese Zodiac sign is a Monkey");
    } else if (result === 9) {
        console.log("Your Chinese Zodiac sign is a Rooster");
    } else if (result === 10) {
        console.log("Your Chinese Zodiac sign is a Dog");
    } else if (result === 11) {
        console.log("Your Chinese Zodiac sign is a Pig");
    }
        } 
        