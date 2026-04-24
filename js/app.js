// --- 1. CLOCK & GREETING (Challenge: Custom Name) ---
function updateDashboard() {
    const now = new Date();
    const hours = now.getHours();
    const name = "Baihaki"; // Nama Kamu
    
    let greeting = "Selamat Malam";
    if (hours < 12) greeting = "Selamat Pagi";
    else if (hours < 15) greeting = "Selamat Siang";
    else if (hours < 18) greeting = "Selamat Sore";

    document.getElementById('greetingText').textContent = `${greeting}, ${name}!`;
    document.getElementById('clockDisplay').textContent = now.toLocaleTimeString('id-ID');
    document.getElementById('dateDisplay').textContent = now.toLocaleDateString('id-ID', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    });
}
setInterval(updateDashboard, 1000);

// --- 2. THEME TOGGLE (Challenge: Light/Dark Mode) ---
const themeBtn = document.getElementById('toggleTheme');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('preferred-theme', isDark ? 'dark' : 'light');
});

// Load saved theme
if (localStorage.getItem('preferred-theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

// --- 3. FOCUS TIMER ---
let timerInterval;
let timeLeft = 1500; // 25 menit

function updateTimerUI() {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    document.getElementById('timer').textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
}

document.getElementById('startBtn').onclick = () => {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerUI();
        } else {
            clearInterval(timerInterval);
            alert("Waktu fokus habis!");
        }
    }, 1000);
};

document.getElementById('stopBtn').onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
};

document.getElementById('resetBtn').onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 1500;
    updateTimerUI();
};

// --- 4. TO-DO LIST (Challenge: Prevent Duplicate) ---
let todos = JSON.parse(localStorage.getItem('my-todos')) || [];

function renderTodos() {
    localStorage.setItem('my-todos', JSON.stringify(todos));
    const list = document.getElementById('todoList');
    list.innerHTML = '';

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="${todo.done ? 'completed' : ''}" style="cursor:pointer">${todo.text}</span>
            <button class="btn-danger" style="padding:5px 10px" onclick="removeTodo(${index})">X</button>
        `;
        li.querySelector('span').onclick = () => toggleTodo(index);
        list.appendChild(li);
    });
}

document.getElementById('addTodoBtn').onclick = () => {
    const input = document.getElementById('todoInput');
    const val = input.value.trim();

    if (!val) return;

    // Challenge: Prevent Duplicate
    const isDuplicate = todos.some(t => t.text.toLowerCase() === val.toLowerCase());
    if (isDuplicate) {
        alert("Tugas sudah ada!");
        return;
    }

    todos.push({ text: val, done: false });
    input.value = '';
    renderTodos();
};

window.removeTodo = (i) => {
    todos.splice(i, 1);
    renderTodos();
};

window.toggleTodo = (i) => {
    todos[i].done = !todos[i].done;
    renderTodos();
};

// Start
updateDashboard();
updateTimerUI();
renderTodos();