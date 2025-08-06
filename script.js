let user_choice = "";
let computer_choice = "";
let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#p");
let youScore = document.querySelector("#you");
let compScore = document.querySelector("#comp");
let drawScore = document.querySelector("#draw");

let you = 0;
let comp = 0;
let draw = 0;
const showwinner = (userwin) => {
  if (userwin) {
    msg.style.backgroundColor = "green";
    msg.textContent = "You win";
    you++;
    youScore.textContent = you;
  } else {
    msg.style.backgroundColor = "red";

    msg.textContent = "Computer win";
    comp++;
    compScore.textContent = comp;
  }
};
choices.forEach(function (choice) {
  choice.addEventListener("click", function () {
    user_choice = choice.id;
    console.log("user_choice", user_choice);
    let options = ["rock", "paper", "scissors"];
    computer_choice = options[Math.floor(Math.random() * 3)];
    console.log("Computer_choice" + computer_choice);

    if (user_choice === computer_choice) {
      msg.style.backgroundColor = "purple";
      msg.textContent = "Draw";
      alert("computer_choice=" + computer_choice);
      draw++;
      drawScore.textContent=draw;
    } else {
      let userwin = true;
      if (user_choice === "rock") {
        userwin = computer_choice === "paper" ? false : true;
        alert("computer_choice=" + computer_choice);
      } else if (user_choice === "paper") {
        userwin = computer_choice === "rock" ? true : false;
        alert("computer_choice=" + computer_choice);
      } else {
        alert("computer_choice" + computer_choice);
        userwin = computer_choice === "paper" ? true : false;
      }
      showwinner(userwin);
    }
  });
});
