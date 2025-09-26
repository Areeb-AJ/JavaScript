let name = prompt("Enter your name:");

// Define questions as objects with proper commas
let question1 = {
    q: "Qno1: What is the capital of France?",
    a: "(A) Paris",
    b: "(B) Sydney",
    c: "(C) Washington DC",
    d: "(D) London",
    correct: "A"
};

let question2 = {
    q: "Qno2: What is the capital of Pakistan?",
    a: "(A) Paris",
    b: "(B) Sydney",
    c: "(C) Islamabad",
    d: "(D) London",
    correct: "C"
};

let question3 = {
    q: "Qno3: What is the capital of France?",
    a: "(A) Paris",
    b: "(B) Sydney",
    c: "(C) Washington DC",
    d: "(D) London",
    correct: "A"
};

// Ask questions and store answers
let answer1 = prompt(`${question1.q}\n${question1.a}\n${question1.b}\n${question1.c}\n${question1.d}`);
let answer2 = prompt(`${question2.q}\n${question2.a}\n${question2.b}\n${question2.c}\n${question2.d}`);
let answer3 = prompt(`${question3.q}\n${question3.a}\n${question3.b}\n${question3.c}\n${question3.d}`);

// Check answers
let score = 0;
if (answer1.toUpperCase() === question1.correct) score++;
if (answer2.toUpperCase() === question2.correct) score++;
if (answer3.toUpperCase() === question3.correct) score++;

// Show result
alert(`${name}, your score is: ${score}/3`);