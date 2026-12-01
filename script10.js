const userNameEl = document.querySelector('#user-name');
const attemptInfoEl = document.querySelector('#attempt-info');
const generateBtn = document.querySelector('#generate-btn');

const reels = [
  document.querySelectorAll('#reel-0 img'),
  document.querySelectorAll('#reel-1 img'),
  document.querySelectorAll('#reel-2 img')
];

const fruits = [
  { name: "peach", img: "https://t4.ftcdn.net/jpg/22/19/99/63/360_F_2219996373_OSRRKK0Y1bnP88Tkq03IhxgYIWVmcimR.jpg" },
  { name: "cherry", img: "https://png.pngtree.com/png-vector/20250805/ourmid/pngtree-minimalistic-red-cherries-slot-machine-icon-flat-design-png-image_17011059.webp" },
  { name: "apple", img: "https://cdn-icons-png.flaticon.com/512/1791/1791305.png" },
  { name: "lemon", img: "https://img.magnific.com/free-vector/fresh-lemon-fruit-healthy_24877-81838.jpg?semt=ais_hybrid&w=740&q=80" },
  { name: "pear", img: "https://images.emojiterra.com/google/noto-emoji/unicode-17.0/color/share/1f350.jpg" }
];

let attempt = 0;

function askUserName() {
  let name = prompt("Введіть ваше ім'я:", "User");
  while (name !== null && name.trim() === "") {
    name = prompt("Ім'я не може бути порожнім! Введіть ваше ім'я:", "User");
  }
  if (name === null) {
    return "User";
  }
  return name.trim();
}

function getUniqueColumnFruits() {
  const copy = [...fruits];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 3);
}

function spinReels() {
  const grid = [[], [], []];

  for (let col = 0; col < 3; col++) {
    const columnFruits = getUniqueColumnFruits();
    for (let row = 0; row < 3; row++) {
      reels[col][row].src = columnFruits[row].img;
      reels[col][row].alt = columnFruits[row].name; 
      grid[row][col] = columnFruits[row].name;
    }
  }
  return grid;
}

function checkWin(grid) {
  for (let row = 0; row < 3; row++) {
    if (grid[row][0] === grid[row][1] && grid[row][1] === grid[row][2]) {
      return true;
    }
  }
  return false;
}

function resetGame() {
  attempt = 0;
  attemptInfoEl.textContent = "Спроба 0 з 3";
  spinReels();
}

const playerName = askUserName();
userNameEl.textContent = playerName;
spinReels();

generateBtn.addEventListener('click', () => {
  attempt++;
  attemptInfoEl.textContent = `Спроба ${attempt} з 3`;

  const currentGrid = spinReels();

  document.querySelectorAll('.cell img').forEach(img => {
    img.classList.remove('animate');
    void img.offsetWidth; 
    img.classList.add('animate');
  });

  const isWinner = checkWin(currentGrid);

  if (isWinner) {
    setTimeout(() => {
      alert(`Вітаємо, ${playerName}! Ви виграли на спробі ${attempt}!`);
      resetGame();
    }, 300);
  } else if (attempt === 3) {
    setTimeout(() => {
      alert(`На жаль, ${playerName}, спроби закінчилися. Спробуйте ще раз!`);
      resetGame();
    }, 300);
  }
});