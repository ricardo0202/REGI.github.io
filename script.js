const output = document.getElementById("passwordOutput");
const copyBtn = document.getElementById("copyBtn");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");
const toast = document.getElementById("toast");

let history = JSON.parse(localStorage.getItem("passwordHistory")) || [];

const chars = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+"
};

lengthInput.oninput = () => lengthValue.textContent = lengthInput.value;

function generatePassword(length, sets) {
    let pool = sets.join("");
    return Array.from({ length }, () =>
        pool[Math.floor(Math.random() * pool.length)]
    ).join("");
}

function strength(length, count) {
    let score = length + count * 5;
    if (score < 20) return ["Débil", 25, "#ef4444"];
    if (score < 30) return ["Media", 60, "#facc15"];
    return ["Fuerte", 100, "#22c55e"];
}

document.getElementById("generatorForm").onsubmit = e => {
    e.preventDefault();

    const sets = [];
    if (upper.checked) sets.push(chars.upper);
    if (lower.checked) sets.push(chars.lower);
    if (numbers.checked) sets.push(chars.numbers);
    if (symbols.checked) sets.push(chars.symbols);

    if (sets.length === 0) return alert("Selecciona al menos una opción");

    const pass = generatePassword(lengthInput.value, sets);
    output.value = pass;

    const [label, width, color] = strength(lengthInput.value, sets.length);
    strengthBar.style.width = width + "%";
    strengthBar.style.background = color;
    strengthText.textContent = "Fuerza: " + label;

    history.unshift(pass);
    history = history.slice(0, 5);
    localStorage.setItem("passwordHistory", JSON.stringify(history));
    renderHistory();
};

copyBtn.onclick = () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value);
    toast.style.display = "block";
    setTimeout(() => toast.style.display = "none", 1500);
};

function renderHistory() {
    historyList.innerHTML = "";
    history.forEach(p => {
        const li = document.createElement("li");
        li.textContent = p;
        historyList.appendChild(li);
    });
    clearHistory.style.display = history.length ? "block" : "none";
}

clearHistory.onclick = () => {
    history = [];
    localStorage.removeItem("passwordHistory");
    renderHistory();
};

renderHistory();
