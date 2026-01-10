let current = '0';
let memory = 0;
let angleMode = 'DEG';
let themes = ['theme-copper', 'theme-mint', 'theme-retro'];
let themeIndex = 0;

const currentEl = document.getElementById('current');
const historyEl = document.getElementById('history');
const modeEl = document.getElementById('mode');

function update() {
    currentEl.textContent = current;
}

function append(val) {
    current = current === '0' ? val : current + val;
    update();
}

function allClear() {
    current = '0';
    historyEl.textContent = '';
    update();
}

function clearEntry() {
    current = '0';
    update();
}

function backspace() {
    current = current.slice(0, -1) || '0';
    update();
}

function calculate() {
    let exp = current
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, Math.PI);

    historyEl.textContent = current;
    current = String(Function(`return ${exp}`)());
    update();
}

function func(type) {
    let x = parseFloat(current);
    let rad = angleMode === 'DEG' ? x * Math.PI / 180 : x;

    const fns = {
        sin: Math.sin(rad),
        cos: Math.cos(rad),
        tan: Math.tan(rad),
        log: Math.log10(x),
        ln: Math.log(x)
    };

    historyEl.textContent = `${type}(${current})`;
    current = String(fns[type]);
    update();
}

function sqrt() { current = String(Math.sqrt(current)); update(); }
function power(n) { current = String(Math.pow(current, n)); update(); }
function powerY() { current += '**'; update(); }
function factorial() {
    let n = parseInt(current), r = 1;
    for (let i = 1; i <= n; i++) r *= i;
    current = String(r); update();
}
function reciprocal() { current = String(1 / current); update(); }
function abs() { current = String(Math.abs(current)); update(); }
function insertPi() { current += Math.PI; update(); }

/* MEMORY */
function memoryAdd() { memory += parseFloat(current); }
function memoryRecall() { current = String(memory); update(); }
function memoryClear() { memory = 0; }

/* MODES */
function toggleAngle() {
    angleMode = angleMode === 'DEG' ? 'RAD' : 'DEG';
    modeEl.textContent = angleMode;
}
function switchTheme() {
    document.body.classList.remove(themes[themeIndex]);
    themeIndex = (themeIndex + 1) % themes.length;
    document.body.classList.add(themes[themeIndex]);
}

/* KEYBOARD INPUT */
document.addEventListener('keydown', e => {
    const keyMap = {
        '+': '+', '-': '-', '*': '×', '/': '÷', '.': '.'
    };

    if (!isNaN(e.key)) append(e.key);
    if (keyMap[e.key]) append(keyMap[e.key]);
    if (e.key === 'Enter') calculate();
    if (e.key === 'Backspace') backspace();
    if (e.key === 'Escape') allClear();
});