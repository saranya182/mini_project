// Variables
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const greeting = document.getElementById('greeting');
const bgBtn = document.getElementById('bgBtn');
const themeSelect = document.getElementById('themeSelect');
const printBtn = document.getElementById('printBtn');
const numbers = document.getElementById('numbers');
const toggleInfoBtn = document.getElementById('toggleInfoBtn');
const info = document.getElementById('info');
const hoverBox = document.getElementById('hoverBox');

// Function: greet user
function greetUser() {
  const name = nameInput.value.trim();
  if (name === '') {
    greeting.textContent = 'Hello, stranger!';
  } else {
    greeting.textContent = `Hello, ${name}! 👋`;
  }
  console.log('Greeted:', name || 'stranger');
}
greetBtn.addEventListener('click', greetUser);

// Function: change background to a random color
function setRandomBackground() {
  const r = Math.floor(Math.random() * 200) + 30;
  const g = Math.floor(Math.random() * 200) + 30;
  const b = Math.floor(Math.random() * 200) + 30;
  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}
bgBtn.addEventListener('click', setRandomBackground);

// Switch statement for themes
themeSelect.addEventListener('change', function(e) {
  const theme = e.target.value;
  switch (theme) {
    case 'light':
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000';
      break;
    case 'dark':
      document.body.style.backgroundColor = '#222';
      document.body.style.color = '#eee';
      break;
    case 'colorful':
      document.body.style.backgroundColor = '#ffeedd';
      document.body.style.color = '#222';
      break;
    default:
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
  }
});

// Loop example: print numbers 1..5
printBtn.addEventListener('click', function() {
  numbers.textContent = '';  // clear existing
  for (let i = 1; i <= 5; i++) {
    const span = document.createElement('span');
    span.textContent = i + ' ';
    numbers.appendChild(span);
  }
});

// Toggle show/hide info
toggleInfoBtn.addEventListener('click', function() {
  info.classList.toggle('hidden');
});

// Hover effect
hoverBox.addEventListener('mouseover', function() {
  hoverBox.style.backgroundColor = '#f0f8ff';
  hoverBox.style.transform = 'scale(1.03)';
});
hoverBox.addEventListener('mouseout', function() {
  hoverBox.style.backgroundColor = '';
  hoverBox.style.transform = '';
});

// While loop demo (logs to console)
function demoWhile() {
  let a = 3;
  while (a > 0) {
    console.log('While loop value:', a);
    a--;
  }
}
demoWhile();
