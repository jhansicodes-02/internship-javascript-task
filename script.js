// ===== DAY 1: JS SETUP =====
console.log("JavaScript Connected Successfully");

// ===== REUSABLE FUNCTIONS =====
function showMessage(text, isSuccess) {
  const message = document.getElementById('formMessage');
  message.textContent = text;
  message.style.color = isSuccess ? 'green' : 'red';
}

// ===== DAY 2: DOM MANIPULATION =====
const greeting = document.getElementById('greeting');
const hours = new Date().getHours();

if (hours < 12) {
  greeting.textContent = "Good Morning! Welcome to My Portfolio";
} else if (hours < 18) {
  greeting.textContent = "Good Afternoon! Welcome to My Portfolio";
} else {
  greeting.textContent = "Good Evening! Welcome to My Portfolio";
}

// ===== DAY 3: EVENT HANDLING =====
document.getElementById('contactForm').addEventListener('submit', validateForm);

// ===== DAY 4: FORM VALIDATION =====
function validateForm(event) {
  event.preventDefault();

  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!email.includes('@')) {
    showMessage("Please enter a valid email address", false);
    return;
  }

  if (message.length < 10) {
    showMessage("Message must be at least 10 characters", false);
    return;
  }

  showMessage("Message sent successfully!", true);
  document.getElementById('contactForm').reset();
}

// ===== DAY 5: DARK MODE =====
const darkModeBtn = document.getElementById('darkModeBtn');

darkModeBtn.addEventListener('click', toggleDarkMode);

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem(
    'darkMode',
    document.body.classList.contains('dark-mode')
  );
}

// ===== DAY 6: LOCAL STORAGE =====
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark-mode');
}

// ===== INTERACTIVE FEATURE: BUTTON COUNTER =====
let count = 0;
const clickBtn = document.getElementById('clickBtn');
const clickCount = document.getElementById('clickCount');

clickBtn.addEventListener('click', () => {
  count++;
  clickCount.textContent = count;
});
