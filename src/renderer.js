const CIRCUMFERENCE = 2 * Math.PI * 90;

let currentMode = 'work';
let timeLeft = 25 * 60;
let totalTime = 25 * 60;
let isRunning = false;
let timerInterval = null;
let completedPomodoros = 0;

const workDuration = 25;
const shortBreakDuration = 5;
const longBreakDuration = 15;
const longBreakInterval = 4;

const timeDisplay = document.getElementById('timeDisplay');
const progressCircle = document.getElementById('progressCircle');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const completedPomodorosEl = document.getElementById('completedPomodoros');
const totalMinutesEl = document.getElementById('totalMinutes');
const tabs = document.querySelectorAll('.tab');

const workDurationInput = document.getElementById('workDuration');
const shortBreakDurationInput = document.getElementById('shortBreakDuration');
const longBreakDurationInput = document.getElementById('longBreakDuration');
const longBreakIntervalInput = document.getElementById('longBreakInterval');

progressCircle.style.strokeDasharray = CIRCUMFERENCE;

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timeDisplay.innerHTML = `${minutes.toString().padStart(2, '0')}<span>:</span>${seconds.toString().padStart(2, '0')}`;

  const progress = (totalTime - timeLeft) / totalTime;
  progressCircle.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
}

function setMode(mode) {
  currentMode = mode;
  tabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.mode === mode);
  });

  let duration;
  switch (mode) {
    case 'work':
      duration = parseInt(workDurationInput.value) || workDuration;
      break;
    case 'shortBreak':
      duration = parseInt(shortBreakDurationInput.value) || shortBreakDuration;
      break;
    case 'longBreak':
      duration = parseInt(longBreakDurationInput.value) || longBreakDuration;
      break;
  }

  totalTime = duration * 60;
  timeLeft = totalTime;
  isRunning = false;
  clearInterval(timerInterval);
  startBtn.textContent = '开始';
  updateDisplay();
}

function startTimer() {
  if (isRunning) {
    isRunning = false;
    clearInterval(timerInterval);
    startBtn.textContent = '继续';
  } else {
    isRunning = true;
    startBtn.textContent = '暂停';

    timerInterval = setInterval(() => {
      timeLeft--;
      updateDisplay();

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        isRunning = false;

        if (currentMode === 'work') {
          completedPomodoros++;
          completedPomodorosEl.textContent = completedPomodoros;
          const workMins = parseInt(workDurationInput.value) || workDuration;
          const currentTotal = parseInt(totalMinutesEl.textContent) || 0;
          totalMinutesEl.textContent = currentTotal + workMins;

          if (completedPomodoros % (parseInt(longBreakIntervalInput.value) || longBreakInterval) === 0) {
            setMode('longBreak');
          } else {
            setMode('shortBreak');
          }
        } else {
          setMode('work');
        }

        startBtn.textContent = '开始';
      }
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  startBtn.textContent = '开始';
  setMode(currentMode);
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => setMode(tab.dataset.mode));
});

startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);

workDurationInput.addEventListener('change', () => {
  if (currentMode === 'work' && !isRunning) setMode('work');
});
shortBreakDurationInput.addEventListener('change', () => {
  if (currentMode === 'shortBreak' && !isRunning) setMode('shortBreak');
});
longBreakDurationInput.addEventListener('change', () => {
  if (currentMode === 'longBreak' && !isRunning) setMode('longBreak');
});

updateDisplay();