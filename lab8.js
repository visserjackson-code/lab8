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
    if (faces < 1 || !Number.isInteger(faces)) {
        throw new Error("Invalid number of faces");
    }
    return Math.floor(Math.random() * faces) + 1;
}




//populate the page with the rollDice button which on click will call the rollDice() function 
function createDiceRoller() {
    const container = document.getElementById("dice-container");
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "Number of Faces";
    container.appendChild(input);

    const button = document.createElement("button");
    button.innerText = "Roll Dice";
    button.onclick = () => {
        const faces = parseInt(input.value);
        try {
            const result = rollDice(faces);
            alert(`You rolled a ${result}`);
        } catch (error) {
            alert(error.message);
        }
    };
    container.appendChild(button);
}
