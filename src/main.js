const classes = [
  { name: 'Dark Knight', icon: '⚔', color: '#f43f5e', skill: 'Twisting Slash' },
  { name: 'Dark Wizard', icon: '✦', color: '#60a5fa', skill: 'Evil Spirits' },
  { name: 'Fairy Elf', icon: '🛡', color: '#34d399', skill: 'Triple Shot' },
];

let heroIndex = 0;
let level = 42;

const className = document.querySelector('#className');
const classSkill = document.querySelector('#classSkill');
const avatar = document.querySelector('#avatar');
const avatarIcon = document.querySelector('#avatarIcon');
const levelLabel = document.querySelector('#level');
const powerLabel = document.querySelector('#power');

function renderHero() {
  const hero = classes[heroIndex];
  className.textContent = hero.name;
  classSkill.textContent = `Skill principal: ${hero.skill}`;
  avatarIcon.textContent = hero.icon;
  avatar.style.setProperty('--hero', hero.color);
  powerLabel.textContent = (level * 137 + heroIndex * 420).toLocaleString('pt-BR');
  levelLabel.textContent = level;
}

document.querySelector('#swapClass').addEventListener('click', () => {
  heroIndex = (heroIndex + 1) % classes.length;
  renderHero();
});

document.querySelector('#farmXp').addEventListener('click', () => {
  level += 1;
  renderHero();
});

renderHero();
