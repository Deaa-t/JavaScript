let input = prompt("How much money do you have?");
console.log(input);
let parsedNumber = parseInt(input);
console.log(parsedNumber);
console.log(typeof parsedNumber);
if (Number.isNaN(parsedNumber)) {
    console.log("The value you entered is not a number. Please enter a valid number.");

} else {
    console.log(`${parsedNumber}`);
}