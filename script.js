// 1. Dynamic Greeting based on time of day
const greetingElement = document.getElementById('dynamic-greeting');
const currentHour = new Date().getHours();
let greetingText = "Welcome to my portfolio!";

if (currentHour < 12) {
    greetingText = "Good Morning! Welcome to my portfolio.";
} else if (currentHour < 18) {
    greetingText = "Good Afternoon! Welcome to my portfolio.";
} else {
    greetingText = "Good Evening! Welcome to my portfolio.";
}
greetingElement.textContent = greetingText;


// 2. Light / Dark Theme Switcher using DOM manipulation
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});


// 3. Interactive DOM Effect: Quick color change on name click
const nameHeader = document.getElementById('user-name');
nameHeader.addEventListener('click', () => {
    nameHeader.style.color = '#3498db';
    setTimeout(() => {
        nameHeader.style.color = '';
    }, 1000);
});