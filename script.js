let state = JSON.parse(localStorage.getItem('cyberMinerSave')) || {
  score: 0,
  clickPower: 1,
  energy: 100,
  maxEnergy: 100,
  clickCost: 25,
  energyCost: 50
};

const tapBtn = document.getElementById('tap-btn');
const floatingContainer = document.getElementById('floating-texts');

function updateUI() {
  document.getElementById('score').innerText = state.score;
  document.getElementById('energy-text').innerText = `${state.energy} / ${state.maxEnergy}`;
  document.getElementById('energy-fill').style.width = `${(state.energy / state.maxEnergy) * 100}%`;
  document.getElementById('click-power-val').innerText = state.clickPower;
  document.getElementById('max-energy-val').innerText = state.maxEnergy;
  document.getElementById('btn-upg-click').innerText = `💎 ${state.clickCost}`;
  document.getElementById('btn-upg-energy').innerText = `💎 ${state.energyCost}`;

  const rankEl = document.getElementById('rank');
  if (state.score >= 1000) rankEl.innerText = 'Кибер-Магнат';
  else if (state.score >= 250) rankEl.innerText = 'Продвинутый';
  else rankEl.innerText = 'Новичок';

  localStorage.setItem('cyberMinerSave', JSON.stringify(state));
}

tapBtn.addEventListener('click', (e) => {
  if (state.energy >= state.clickPower) {
    state.score += state.clickPower;
    state.energy -= state.clickPower;
    showFloatingText(e.clientX, e.clientY, `+${state.clickPower}`);
    updateUI();
  }
});

function showFloatingText(x, y, text) {
  const el = document.createElement('div');
  el.className = 'floating-num';
  el.innerText = text;
  const rect = tapBtn.getBoundingClientRect();
  el.style.left = `${x - rect.left + 40}px`;
  el.style.top = `${y - rect.top}px`;
  floatingContainer.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

function buyUpgrade(type) {
  if (type === 'click' && state.score >= state.clickCost) {
    state.score -= state.clickCost;
    state.clickPower += 1;
    state.clickCost = Math.round(state.clickCost * 1.6);
  } else if (type === 'energy' && state.score >= state.energyCost) {
    state.score -= state.energyCost;
    state.maxEnergy += 50;
    state.energy = state.maxEnergy;
    state.energyCost = Math.round(state.energyCost * 1.7);
  }
  updateUI();
}

setInterval(() => {
  if (state.energy < state.maxEnergy) {
    state.energy = Math.min(state.maxEnergy, state.energy + 1);
    updateUI();
  }
}, 1000);

updateUI();
