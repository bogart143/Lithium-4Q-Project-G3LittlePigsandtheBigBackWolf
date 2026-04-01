let currentQuestion = 1;
let level = "";

function hideLevelText() {
    document.getElementById("levelText").style.display = "none";
}

function easyLevel() {
    hideLevelText();
    level = "easy";
    currentQuestion = 1;
    showQuestion();
}

function mediumLevel() {
    hideLevelText();
    level = "medium";
    currentQuestion = 1;
    showQuestion();
}

function hardLevel() {
    hideLevelText();
    level = "hard";
    currentQuestion = 1;
    showQuestion();
}

function extremeLevel() {
    hideLevelText();
    level = "extreme";
    currentQuestion = 1;
    showQuestion();
}

function showQuestion() {
    let questionText = "";
    let choice1 = "";
    let choice2 = "";
    let choice3 = "";
    let choice4 = "";
    let answer = "";
    let explanation = "";

    if (level === "easy") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "Cat"; choice2 = "Dog"; choice3 = "Snake"; choice4 = "Tiger";
            answer = "Snake";
            explanation = "Snake is the only reptile among the options, while Cat, Dog, and Tiger are all mammals.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "2"; choice2 = "4"; choice3 = "6"; choice4 = "9";
            answer = "9";
            explanation = "2, 4, and 6 are all even numbers, while 9 is an odd number.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Apple"; choice2 = "Banana"; choice3 = "Carrot"; choice4 = "Mango";
            answer = "Carrot";
            explanation = "Apple, Banana, and Mango are all fruits, while Carrot is a vegetable.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "Monday"; choice2 = "Tuesday"; choice3 = "Friday"; choice4 = "Christmas";
            answer = "Christmas";
            explanation = "Monday, Tuesday, and Friday are all days of the week, while Christmas is a holiday.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "Red"; choice2 = "Blue"; choice3 = "Green"; choice4 = "Circle";
            answer = "Circle";
            explanation = "Red, Blue, and Green are all colors, while Circle is a shape.";
        }
    }

    if (level === "medium") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "10"; choice2 = "20"; choice3 = "30"; choice4 = "25";
            answer = "25";
            explanation = "10, 20, and 30 are all multiples of 10, while 25 is not a multiple of 10.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "Square"; choice2 = "Rectangle"; choice3 = "Triangle"; choice4 = "Cube";
            answer = "Cube";
            explanation = "Square, Rectangle, and Triangle are all 2D shapes, while Cube is a 3D shape.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Oxygen"; choice2 = "Hydrogen"; choice3 = "Water"; choice4 = "Nitrogen";
            answer = "Water";
            explanation = "Oxygen, Hydrogen, and Nitrogen are all elements, while Water is a compound made of hydrogen and oxygen.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "January"; choice2 = "February"; choice3 = "April"; choice4 = "June";
            answer = "February";
            explanation = "January, April, and June all have 31 days, while February has 28 or 29 days.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "Philippines"; choice2 = "Japan"; choice3 = "China"; choice4 = "Asia";
            answer = "Asia";
            explanation = "Philippines, Japan, and China are all countries, while Asia is a continent.";
        }
    }

    if (level === "hard") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "15"; choice2 = "25"; choice3 = "35"; choice4 = "40";
            answer = "40";
            explanation = "15, 25, and 35 are all odd numbers, while 40 is an even number.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "Heart"; choice2 = "Brain"; choice3 = "Stomach"; choice4 = "Bone";
            answer = "Bone";
            explanation = "Heart, Brain, and Stomach are all organs in the human body, while Bone is a type of connective tissue.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Mercury"; choice2 = "Venus"; choice3 = "Earth"; choice4 = "Sun";
            answer = "Sun";
            explanation = "Mercury, Venus, and Earth are all planets in our solar system, while the Sun is a star.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "9"; choice2 = "16"; choice3 = "25"; choice4 = "30";
            answer = "30";
            explanation = "9, 16, and 25 are all perfect squares (3^2, 4^2, and 5^2 respectively), while 30 is not a perfect square.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "Democracy"; choice2 = "Monarchy"; choice3 = "Republic"; choice4 = "Economy";
            answer = "Economy";
            explanation = "Democracy, Monarchy, and Republic are all forms of government, while Economy is an economic system.";
        }
    }

    if (level === "extreme") {
        if (currentQuestion === 1) {
            questionText = "Which is the odd one out?";
            choice1 = "1"; choice2 = "2"; choice3 = "3"; choice4 = "4";
            answer = "1";
            explanation = "1 is the only number that is not a prime number among 2, 3, and 4.";
        } else if (currentQuestion === 2) {
            questionText = "Which is the odd one out?";
            choice1 = "8"; choice2 = "27"; choice3 = "64"; choice4 = "100";
            answer = "100";
            explanation = "8, 27, and 64 are all perfect cubes (2^3, 3^3, and 4^3 respectively), while 100 is not a perfect cube.";
        } else if (currentQuestion === 3) {
            questionText = "Which is the odd one out?";
            choice1 = "Square"; choice2 = "Rectangle"; choice3 = "Parallelogram"; choice4 = "Circle";
            answer = "Circle";
            explanation = "Square, Rectangle, and Parallelogram are all quadrilaterals with straight sides, while Circle is a round shape with no straight sides.";
        } else if (currentQuestion === 4) {
            questionText = "Which is the odd one out?";
            choice1 = "Light"; choice2 = "Sound"; choice3 = "Heat"; choice4 = "Rock";
            answer = "Rock";
            explanation = "Light, Sound, and Heat are all forms of energy, while Rock is a solid material.";
        } else if (currentQuestion === 5) {
            questionText = "Which is the odd one out?";
            choice1 = "0"; choice2 = "-6"; choice3 = "-7"; choice4 = "√4";
            answer = "√4";
            explanation = "√4 is equal to 2, which is a positive integer, while the others are either negative or zero.";
        }
    }

    let html = `<h2>Question ${currentQuestion} / 5</h2>
    <p>${questionText}</p>
    <div class="choices">
        <button onclick="checkAnswer('${choice1}', '${answer}', '${explanation}')">${choice1}</button>
        <button onclick="checkAnswer('${choice2}', '${answer}', '${explanation}')">${choice2}</button>
        <button onclick="checkAnswer('${choice3}', '${answer}', '${explanation}')">${choice3}</button>
        <button onclick="checkAnswer('${choice4}', '${answer}', '${explanation}')">${choice4}</button>
    </div>
    <p id='feedback'></p>`;
    document.getElementById("game").innerHTML = html;

}

function checkAnswer(choice, answer, explanation) {
    let feedback = document.getElementById("feedback");

    if (choice === answer) {
        feedback.innerText = "Correct! " + explanation;
    } else {
        feedback.innerText = "Incorrect!";
    }

    if (!document.getElementById("nextButton")) {
        let nextButton = document.createElement("button");
        nextButton.id = "nextButton";
        nextButton.style.marginTop = "10px";

        if (currentQuestion < 5) {
            nextButton.innerText = "Next Question";
            nextButton.onclick = function() {
                currentQuestion++;
                showQuestion();
            };
        } else {
            nextButton.innerText = "Back to Levels";
            nextButton.onclick = function() {
                location.reload();
            };
        }

        document.getElementById("game").appendChild(nextButton);
    }
}