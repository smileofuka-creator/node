import gradient from "gradient-string";
import chalkAnimation from "chalk-animation";
import { createSpinner } from "nanospinner";
import inquirer from "inquirer";

// console.log(gradient(["cyan", "pink"])("Chadlaa!"));
console.log("hi my boy");
// chalkAnimation.rainbow("Yu bn ma bro");
// const spinner = createSpinner("Run test").start();

let answers = await inquirer.prompt({
  username: "player_name", //variable name
  type: "onput",

  message: "Таны нэрийг мэдэхийг хүсэж байна.",
});

console.log(answers);

let q1 = await inquirer.prompt({
  type: "rawlist",
  name: "answer1",
  message: "Дэлхийн хамгийн том тив аль вэ?",
  choices: ["Африк", "Ази", "Европ", "Америк"],
});

const correctAnswer1 = "Ази";

if (q1.answer === correctAnswer1) {
  console.log(gradient(["purple", "white"])("Тийм шүү дээ"));
} else {
  console.log("За дахиад нэг бодоо хө");
  console.log(correctAnswer1, "Ene shuudee");
}

// console.log(q1.answer1);

let q2 = await inquirer.prompt({
  type: "rawlist",
  name: "answer2",
  message: "Монгол Улсын нийслэл аль вэ?",
  choices: ["Дархан", "Эрдэнэт", "Улаанбаатар", "Ховд"],
});
const correctAnswer2 = "Улаанбаатар";

if (q2.answer === correctAnswer2) {
  console.log(gradient(["purple", "pink"])("Тийм шүү дээ"));
} else {
  console.log("За дахиад нэг бодоо хө");
  console.log(correctAnswer2, "Ene shuudee");
}
// console.log(q2);

let q3 = await inquirer.prompt({
  type: "rawlist",
  name: "answer3",
  message: "Нарны аймагт хэдэн гараг байдаг вэ?",
  choices: ["7", "8", "9", "10"],
});
const correctAnswer3 = "8";

if (q3.answer3 === correctAnswer3) {
  console.log(gradient(["rainbow", "pink"])("Тийм шүү дээ"));
} else {
  console.log("За дахиад нэг бодоо хө");
}

let q4 = await inquirer.prompt({
  type: "rawlist",
  name: "answer4",
  message: "Дэлхийн хамгийн урт гол аль вэ?",
  choices: ["Амазон", "Нил", "Янцзы", "Миссисипи"],
});

const correctAnswer4 = "Нил";

if (q4.answer4 === correctAnswer4) {
  console.log(gradient(["orange", "pink"])("Тийм шүү дээ"));
} else {
  console.log("За дахиад нэг бодоо хө");
}

// console.log(q4);
let q5 = await inquirer.prompt({
  type: "rawlist",
  message: "Хүний биеийн хамгийн том эрхтэн юу вэ?",
  choices: ["Зүрх", "Элэг", "Арьс", "Уушиг"],
});
const correctAnswer5 = "Арьс";

if (q5.answer5 === correctAnswer5) {
  console.log("Тийм шүү дээ");
} else {
  console.log("За дахиад нэг бодоо хө");
}

// console.log(q5);
