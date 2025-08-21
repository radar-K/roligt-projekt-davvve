"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
// Fråga användaren och returnera svaret som Promise<string>
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
// Funktion för att kolla svar
function checkAnswer(question, userAnswer) {
    if (userAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
        console.log(" Rätt!");
        return true;
    }
    else {
        console.log(`Fel. Rätt svar var: ${question.answer}`);
        return false;
    }
}
async function main() {
    // Skapa readline-interface
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    // Fråga användaren om namn
    const name = await ask(rl, "Vad heter du?");
    console.log("Hej " + name);
    // Skapa en array med flera frågor
    const questions = [
        { text: "Vad heter huvudstaden i Sverige?", answer: "Stockholm" },
        { text: "Vilket språk körs i webbläsaren?", answer: "JavaScript" },
        { text: "Vad är 2 + 2?", answer: "4" },
    ];
    // Variabel för att hålla poäng
    let score = 0;
    // Loopa igenom frågorna
    for (const question of questions) {
        const userAnswer = await ask(rl, question.text);
        if (checkAnswer(question, userAnswer)) {
            score++;
        }
    }
    // Skriv ut slutpoängen
    console.log(`\n🎯 Du fick ${score} av ${questions.length} rätt!`);
    // Stäng readline
    rl.close();
}
main();
