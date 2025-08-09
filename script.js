//Press a button to choose your path
//See the README file for more information

/* VARIABLES */
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let nextButton;
let screen = 0;

/* COLOURS */
let bgColor = "teal";
let buttonColor = "lavender";

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600, 400);
  textAlign(CENTER);
  textFont('Georgia'); // Using a built-in font
  noStroke();

  // Set up the home screen
  background(bgColor);
  fill("plum");
  textSize(30);
  text("Letter From the Past", width - width / 1.4, height / 2 - 130);
  textSize(14);
  text("Click the lavender buttons \nto proceed", width / 1.4, height / 2 - 145);
  textSize(18);
  fill("white");
  text(
    "After a hard day's work at the office, you have just arrived home \nbut as you walk in, there's a letter peeping through your door. \nWhat's inside?",
    width / 2, height / 2 - 60
  );

  // Create buttons
  enterButton = new Sprite(width / 2, height / 2 + 120);
  a1Button = new Sprite(-200, -200);
  a2Button = new Sprite(-50, -50);
  b1Button = new Sprite(-100, -100);
  b2Button = new Sprite(-150, -150);
  nextButton = new Sprite(-300, -300);
}

/* DRAW LOOP REPEATS */
function draw() {
  // Draw Enter button
  enterButton.w = 175;
  enterButton.h = 60;
  enterButton.collider = "k";
  enterButton.text = "Open?";
  enterButton.color = buttonColor;

  // Handle navigation
  if (enterButton.mouse.presses()) {
    showScreen1();
    screen = 1;
  }

  if (screen == 1) {
    if (a1Button.mouse.presses()) {
      showScreen2();
      screen = 2;
    } else if (a2Button.mouse.presses()) {
      showScreen5();
      screen = 5;
    }
  } else if (screen == 2) {
    if (b1Button.mouse.presses()) {
      showScreen3();
      screen = 3;
    } else if (b2Button.mouse.presses()) {
      showScreen5();
      screen = 5;
    }
  } else if (screen == 3) {
    if (nextButton.mouse.presses()) {
      showScreen4();
      screen = 4;
    }
  } else if (screen == 5) {
    if (nextButton.mouse.presses()) {
      showScreen6();
      screen = 6;
    }
  }

  print(screen);
}

/* FUNCTIONS TO DISPLAY SCREENS */
function showScreen1() {
  background(bgColor);
  text(
    "Inside was your mother's name \nYou wonder what she has to say to you now after so many years.\n\nYou're hesitant and skeptical to open the letter\nWhat will you do?",
    width / 2, height / 2 - 125
  );
  enterButton.pos = { x: -100, y: -100 };
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -150, y: -150 };
  nextButton.pos = { x: -300, y: -300 };

  a1Button.pos = { x: width / 2 - 110, y: height / 2 + 120 };
  a1Button.w = 175;
  a1Button.h = 60;
  a1Button.collider = "k";
  a1Button.color = buttonColor;
  a1Button.text = "Open";

  a2Button.pos = { x: width / 2 + 110, y: height / 2 + 120 };
  a2Button.w = 175;
  a2Button.h = 60;
  a2Button.collider = "k";
  a2Button.color = buttonColor;
  a2Button.text = "Ignore";
}

function showScreen2() {
  background(bgColor);
  text(
    "Reading through you discover your \nmother wants to reconcile with you. You're surprised initially. \nBut you're still weary. What will you do?",
    width / 2, height / 2 - 125
  );
  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };
  nextButton.pos = { x: -300, y: -300 };

  b1Button.pos = { x: width / 2 - 110, y: height / 2 + 120 };
  b1Button.w = 150;
  b1Button.h = 60;
  b1Button.collider = "k";
  b1Button.color = buttonColor;
  b1Button.text = "Write to \nher";

  b2Button.pos = { x: width / 2 + 110, y: height / 2 + 120 };
  b2Button.w = 150;
  b2Button.h = 60;
  b2Button.collider = "k";
  b2Button.color = buttonColor;
  b2Button.text = "Ignore";
}

function showScreen3() {
  background(bgColor);
  text(
    "As you're writing the letter, you feel a sense \nof comfort. You and your mother are finally speaking. \nAlthough you are feeling a bit nervous, you still go ahead\nwith writing to her. Some part of you has always \nwanted to reach out, but was too afraid of the consequences. \nNow you're feeling confident and brave.",
    width / 2, height / 2 - 110
  );

  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -150, y: -150 };

  // Show Next button to go to screen 4
  nextButton.pos = { x: width / 2, y: height / 2 + 120 };
  nextButton.w = 150;
  nextButton.h = 60;
  nextButton.collider = "k";
  nextButton.color = buttonColor;
  nextButton.text = "Next";
}

function showScreen4() {
  background(bgColor);
  text(
    "You finally finish writing the letter and \nyou send it off to your mother. Some days later \nyou receive a response \nand she wants to meet you! That's great news for you! \nYou both arrange a time and place and soon you're both \nspeaking and getting along again...",
    width / 2, height / 2 - 140
  );
  nextButton.pos = { x: -300, y: -300 };
}

function showScreen5() {
  background(bgColor);
  text(
    "You chose to ignore your mother’s letter. \nShe never writes again. \nThe silence grows longer with each passing year.",
    width / 2, height / 2 - 100
  );

  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };
  b1Button.pos = { x: -100, y: -100 };
  b2Button.pos = { x: -150, y: -150 };

  nextButton.pos = { x: width / 2, y: height / 2 + 120 };
  nextButton.w = 150;
  nextButton.h = 60;
  nextButton.collider = "k";
  nextButton.color = buttonColor;
  nextButton.text = "Next";
}

function showScreen6() {
  background(bgColor);
  text(
    "Years go by and you carry the weight of the unopened letter. \nYou’ll never know what your mother wrote or how she felt. \nYou wonder if she ever thought of you again. \nThat chance to reconnect is now gone forever.",
    width / 2, height / 2 - 100
  );
  nextButton.pos = { x: -300, y: -300 };
}
