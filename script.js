const width = 28; // if we divide 420px (the width of grid we just defiend in css) by 15px (the width of every div in grid)
// it will give you 28px so 28px is the No of divs at every cloumn and every rows beacause  28 (column) * 28 (rows) = 784 the number of squares
const grid = document.querySelector(".grid");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart"); // restart button
const overlayEel = document.getElementsByClassName("overlay"); // overlay
let squares = [];
let waitingTunnel = null;
let score = 0;
// 28 (column) * 28 (rows) = 784 the number of squares
// 0 - pac-dots
// 1 - wall
// 2 - ghost-lair
// 3 - power-pellet
// 4 - empty
const layout = [
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0,
  1, 1, 1, 1, 0, 1, 1, 3, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1,
  1, 0, 1, 1, 1, 1, 3, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
  1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1,
  1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  0, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 0, 1, 1, 4, 1, 1, 1, 4, 4, 1, 1, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 1, 0, 1, 1, 4, 1, 4, 4, 4, 4, 4, 4, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1,
  4, 4, 4, 4, 4, 4, 0, 0, 0, 4, 1, 4, 4, 4, 4, 4, 4, 1, 4, 0, 0, 0, 4, 4, 4, 4,
  4, 4, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 4, 4, 4, 4, 4, 4, 1, 4, 1, 1, 0, 1, 1,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1, 1, 0,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1,
  1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4,
  4, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0,
  1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1,
  1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 3, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0,
  0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 3, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0,
  1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1,
  1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0,
  0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1,
  1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0,
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1,
  1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 1,
];

//create board
function createBoard() {
  for (let i = 0; i < layout.length; i++) {
    // create a square
    const square = document.createElement("div");
    square.classList.add("square");
    // put square in grid
    grid.appendChild(square);
    // put square in squares array
    squares.push(square);
    if (layout[i] === 0) {
      squares[i].classList.add("pac-dot");
    } else if (layout[i] === 1) {
      squares[i].classList.add("wall");
    } else if (layout[i] === 2) {
      squares[i].classList.add("ghost-lair");
    } else if (layout[i] === 3) {
      squares[i].classList.add("power-pellet");
    }
  }
}
createBoard();

//starting postion of pacman
let pacmanCurrentIndex = 490;
squares[pacmanCurrentIndex].classList.add("pacman");

function control(e) {
  e.preventDefault(); // prevent page scrolling with arrow keys
  squares[pacmanCurrentIndex].classList.remove("pacman");
  // if method
  /*if (e.key === "ArrowDown") {
    pacmanCurrentIndex += 28;
  } else if (e.key === "ArrowUp") {
    pacmanCurrentIndex -= 28;
  } else if (e.key === "ArrowLeft") {
    pacmanCurrentIndex--;
  } else if (e.key === "ArrowRight") {
    pacmanCurrentIndex++;
  } */

  // switch method
  switch (e.key) {
    case "ArrowDown":
      if (
        !squares[pacmanCurrentIndex + width].classList.contains("ghost-lair") &&
        !squares[pacmanCurrentIndex + width].classList.contains("wall") && // didnt penetrates wall
        pacmanCurrentIndex + width < width * width // didnt go out down of grid
      )
        pacmanCurrentIndex += width;
      break;
    case "ArrowUp":
      if (
        !squares[pacmanCurrentIndex - width].classList.contains("ghost-lair") &&
        !squares[pacmanCurrentIndex - width].classList.contains("wall") && // didnt penetrates wall
        pacmanCurrentIndex - width >= 0 // didnt go out top of grid
      )
        pacmanCurrentIndex -= width;
      break;
    case "ArrowLeft":
      // implementing pacman's shourtcut using indexs
      if (pacmanCurrentIndex === 364 && waitingTunnel === "left") {
        pacmanCurrentIndex = 391;
        waitingTunnel = null;
      } else if (
        // when you check inside array use pacmanCurrentIndex - 1 and Never use pacmanCurrentIndex-- beacuse  pacmanCurrentIndex-- changes the index before the IF finishes, causing wrong checks and skipping movement.
        !squares[pacmanCurrentIndex - 1].classList.contains("ghost-lair") &&
        !squares[pacmanCurrentIndex - 1].classList.contains("wall") && // didnt penetrates wall
        pacmanCurrentIndex % width !== 0 // didnt go out left of grid
      )
        pacmanCurrentIndex--; // pacmanCurrentIndex - 1; wrong beacsue They calculate a value but do not assign it back to pacmanCurrentIndex.

      if (pacmanCurrentIndex === 364) waitingTunnel = "left";
      else waitingTunnel = null;
      break;
    case "ArrowRight":
      // implementing pacman's shourtcut using indexs
      if (pacmanCurrentIndex === 391 && waitingTunnel === "right") {
        pacmanCurrentIndex = 364;
        waitingTunnel = null;
      } else if (
        // when you check inside array use pacmanCurrentIndex + 1 and Never use pacmanCurrentIndex++ beacuse  pacmanCurrentIndex++ changes the index before the IF finishes, causing wrong checks and skipping movement.
        !squares[pacmanCurrentIndex + 1].classList.contains("ghost-lair") &&
        !squares[pacmanCurrentIndex + 1].classList.contains("wall") && // didnt penetrates wall
        pacmanCurrentIndex % width < width - 1 // didnt go out right of grid
      )
        pacmanCurrentIndex++; // pacmanCurrentIndex + 1; wrong beacsue They calculate a value but do not assign it back to pacmanCurrentIndex.

      if (pacmanCurrentIndex === 391) waitingTunnel = "right";
      else waitingTunnel = null;
      break;
  }
  squares[pacmanCurrentIndex].classList.add("pacman");
  pacDotEaten();
  powerPelletEaten();
}

document.addEventListener("keydown", control);
restartBtn.addEventListener("click", restartGame); // restert

// Listen for key presses anywhere
/* window.addEventListener("keydown", function (event) {
  console.log("Key pressed:", event.key)
}) */

function pacDotEaten() {
  // remove pac dot
  if (squares[pacmanCurrentIndex].classList.contains("pac-dot")) {
    squares[pacmanCurrentIndex].classList.remove("pac-dot");
    score++;

    scoreDisplay.innerHTML = score;
  }
}

function powerPelletEaten() {
  // remove power pellet
  if (squares[pacmanCurrentIndex].classList.contains("power-pellet")) {
    squares[pacmanCurrentIndex].classList.remove("power-pellet");
    // add a score of 10
    score += 10;
    // change each of the four ghosts to isScared
    ghosts.forEach((ghost) => (ghost.isScared = true));
    scoreDisplay.innerHTML = score;
    // use setTimeout to unscare ghosts after 10 seconds
    setTimeout(unScareGhots, "10000");
  }
}

function unScareGhots() {
  ghosts.forEach((ghost) => (ghost.isScared = false));
}

class Ghosts {
  constructor(className, startIndex, speed) {
    this.className = className;
    this.startIndex = startIndex;
    this.speed = speed;
    this.currentIndex = startIndex;
    this.isScared = false;
    this.timerId = NaN;
  }
}

const ghosts = [
  new Ghosts("blinky", 348, 250),
  new Ghosts("pinky", 376, 400),
  new Ghosts("inky", 351, 300),
  new Ghosts("clyde", 379, 500),
];

ghosts.forEach((ghost) => {
  squares[ghost.currentIndex].classList.add(ghost.className);
  squares[ghost.currentIndex].classList.add("ghost");
});

// move the ghosts
ghosts.forEach((ghost) => moveGhost(ghost));
function moveGhost(ghost) {
  const directions = [-1, +1, -width, +width];
  let direction = directions[Math.floor(Math.random() * directions.length)];
  ghost.timerId = setInterval(function () {
    if (
      !squares[ghost.currentIndex + direction].classList.contains("ghost") &&
      !squares[ghost.currentIndex + direction].classList.contains("wall")
    ) {
      // remove any ghost class
      squares[ghost.currentIndex].classList.remove(ghost.className);
      squares[ghost.currentIndex].classList.remove("ghost", "scared-ghost");
      // add direction
      ghost.currentIndex += direction;
      // add any ghost class
      squares[ghost.currentIndex].classList.add(ghost.className);
      squares[ghost.currentIndex].classList.add("ghost");
    } else {
      direction = directions[Math.floor(Math.random() * directions.length)];
    }
    if (ghost.isScared) {
      squares[ghost.currentIndex].classList.add("scared-ghost");
    }

    // if the ghost is current scared AND pacman is on it
    if (
      ghost.isScared &&
      squares[ghost.currentIndex].classList.contains("pacman")
    ) {
      // remove classnames =>  ghost.className,"ghost","scared-ghost"
      squares[ghost.currentIndex].classList.remove(
        ghost.className,
        "ghost",
        "scared-ghost"
      );

      // change ghots currentIndex back to its startIndex
      ghost.currentIndex = ghost.startIndex;

      // add a score of 100
      score += 100;

      // re-add classnames of ghost.className and 'ghost' to the ghosts new position
      squares[ghost.currentIndex].classList.add(
        ghost.className,
        "ghost",
        "scared-ghost"
      );
    }
    checkForGameOver();
    checkForWin();
  }, ghost.speed);
}

// check for game over
function checkForGameOver() {
  if (
    squares[pacmanCurrentIndex].classList.contains("ghost") &&
    !squares[pacmanCurrentIndex].classList.contains("scared-ghost")
  ) {
    console.log("Game over!");
    // for each ghost - we need to stop it moving
    ghosts.forEach((ghost) => clearInterval(ghost.timerId));
    // remove eventlistener from our control
    document.removeEventListener("keydown", control);
    // remove class d-none from ovarlay
    Array.from(overlayEel).forEach((overlay) => {
      overlay.classList.remove("d-none");
      overlay.classList.add("lose");
    });
  }
}

// check for  win
function checkForWin() {
  if (score === 274) {
    console.log("You won!");
    // for each ghost - we need to stop it moving
    ghosts.forEach((ghost) => clearInterval(ghost.timerId));
    // remove eventlistener from our control
    document.removeEventListener("keydown", control);
    // remove class d-none from ovarlay
    Array.from(overlayEel).forEach((overlay) => {
      overlay.classList.remove("d-none");
      overlay.classList.add("win");
      overlay.querySelector(".popup-message").textContent = "You Won!";
    });
  }
}

function restartGame() {
  // 1. Hide overlay
  Array.from(overlayEel).forEach((overlay) => {
    overlay.classList.add("d-none");
    overlay.classList.remove("win", "lose");
  });

  // 2. Reset score
  score = 0;
  scoreDisplay.textContent = score;

  // 3. Clear board and rebuild
  grid.innerHTML = "";
  squares = [];
  createBoard();

  // 4. Reset Pac-Man
  pacmanCurrentIndex = 490;
  squares[pacmanCurrentIndex].classList.add("pacman");

  // 5. Reset ghosts
  ghosts.forEach((ghost) => {
    clearInterval(ghost.timerId); // stop old intervals
    ghost.currentIndex = ghost.startIndex;
    ghost.isScared = false;

    squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
  });

  // 6. Re-enable Pac-Man movement
  document.addEventListener("keydown", control);

  // 7. Restart ghost movement
  ghosts.forEach((ghost) => moveGhost(ghost));
}
