import readline from "node:readline";
import type { Interface } from "node:readline"; // Här importeras bara typer

function ask(rl: Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

type Question = {
  text: string;
  answer: string;
  help?: string;
};

// Funktion för att kolla svar
function checkAnswer(question: Question, userAnswer: string): boolean {
  if (userAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
    console.log(" Rätt!");
    return true;
  } else {
    console.log(`Fel. Rätt svar var: ${question.answer}`);
    return false;
  }
}

async function main() {
  const rl: Interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  // namn
  const name = await ask(rl, "Vad heter du?");
  console.log("Hej " + name);

  // array frågor
  const questions: Question[] = [
    { text: "Vad heter huvudstaden i Sverige?", answer: "Stockholm" },
    { text: "Vilket språk körs i webbläsaren?", answer: "JavaScript" },
    { text: "Vad är 2 + 2?", answer: "4" },
  ];

  let score = 0;

  // Loopa igenom frågorna
  for (const question of questions) {
    const userAnswer = await ask(rl, question.text);
    if (checkAnswer(question, userAnswer)) {
      score++;
    }
  }

  // slutpoängen
  console.log(`\n🎯 Du fick ${score} av ${questions.length} rätt!`);

  rl.close();
}

main();
