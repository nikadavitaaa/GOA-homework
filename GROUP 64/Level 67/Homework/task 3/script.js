userScore = 0;
computerScore = 0;

function play(userChoice) {
    choices = ["rock", "paper", "scissors"];
    computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("computerChoiceText").textContent = "Computer chose: " + computerChoice;

    allChoices = document.querySelectorAll(".choice");
    for (i = 0; i < allChoices.length; i++) {
        allChoices[i].classList.remove("selected");
    }

    document.getElementById(userChoice).classList.add("selected");

    result = "";

    if (userChoice === computerChoice) {
        result = "It's a draw!";
    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You won!";
        userScore++;
    } else {
        result = "You lost!";
        computerScore++;
    }

    document.getElementById("result").textContent = result;
    document.getElementById("userScore").textContent = userScore;
    document.getElementById("computerScore").textContent = computerScore;
}
