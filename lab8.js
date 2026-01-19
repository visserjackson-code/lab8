//Define on paper, all the user stories (functionalities) you will need for this page.


//User story 1: As a user, I want to be able to roll a dice and get a random number
//User story 2: As a user, I want to be able to choose how many faces the dice has (e.g. 6 for a standard dice, or more for a D&D type game)
//User Story 3: As a user, I want to be able to click a button to roll the dice and have the result display on screen
//User Story 4: As a user, I want a clean, bug-free interface. I should not be able to enter negative numbers or strings, for instance, for the number of faces the dice has

// Make a simple storyboard of the user using the system.

// 1. The user opens the dice rolling application.
// 2. The user sees a text input field labeled "Number of Faces" and a "Roll Dice" button.
// 3. The user enters a valid number (e.g., 6) into the input field.
// 4. The user clicks the "Roll Dice" button.
// 5. The application generates a random number between 1 and the number of faces specified.
// 6. The result is displayed on the screen.
// 7. The user can change the number of faces and roll the dice again.
// 8. If the user enters an invalid input (e.g., a negative number or a string), an error message is displayed.

// Create the roll dice function by passing an argument, in order to reutilize the same function
// multiple times
function rollDice(faces) {
    if (typeof faces !== "number" || faces <= 0) { // defensive if check toguard against unintended input #1
        return alert("Faces must be a whole number greater than 0. Decimals are not allowed.");
    }
    return Math.floor(Math.random() * faces) + 1; //otherwise, roll the dice and return a random whole number within the possible range
}

//populate page with initial input field
const container = document.getElementById("dice-container");
const input = document.createElement("input");
input.placeholder = "Number of Faces";
// defensive if check toguard against unintended input #2
input.type = "number";
input.min = 1;        // lowest allowed value
// input.max = 20;       // 20 seems safe if a maximum faces is needed, but for now we'll leave it open-ended
input.step = 1;       // whole numbers only
input.required = true;
container.appendChild(input);


//create button and add to page
const button = document.createElement("button");
button.textContent = "Roll Dice";
document.body.appendChild(button);



//add event listener to button
button.addEventListener("click", () => {
    const faces = Math.floor(Number(input.value));
    const result = rollDice(faces);
    result.textContent = `Result: ${result}`;

    //now append result to document somewhere user can see it
const visibleResultDiv = document.getElementById("result-container");
visibleResultDiv.textContent = `Congratulations! You rolled: ${result}`;
});

