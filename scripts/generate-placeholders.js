const fs = require('fs');
const path = require('path');

function createPosterSVG(title, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="750" height="1125" viewBox="0 0 750 1125">
  <rect fill="${color}" width="750" height="1125"/>
  <rect fill="rgba(0,0,0,0.3)" width="750" height="1125"/>
  <text x="375" y="520" text-anchor="middle" fill="#C5A44E" font-family="Georgia,serif" font-size="48" font-weight="bold">${title}</text>
  <text x="375" y="580" text-anchor="middle" fill="#999" font-family="Arial,sans-serif" font-size="24">750 x 1125</text>
</svg>`;
}

function createHeroSVG(title, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="#0a0a0a"/></linearGradient></defs>
  <rect fill="url(#g)" width="1920" height="1080"/>
  <text x="960" y="500" text-anchor="middle" fill="#C5A44E" font-family="Georgia,serif" font-size="72" font-weight="bold">${title}</text>
  <text x="960" y="580" text-anchor="middle" fill="#999" font-family="Arial,sans-serif" font-size="32">1920 x 1080</text>
</svg>`;
}

function createHeadshotSVG(name, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
  <rect fill="${color}" width="600" height="800"/>
  <circle cx="300" cy="280" r="120" fill="rgba(255,255,255,0.15)"/>
  <rect x="180" y="440" width="240" height="280" rx="10" fill="rgba(255,255,255,0.1)"/>
  <text x="300" y="760" text-anchor="middle" fill="#C5A44E" font-family="Arial,sans-serif" font-size="28" font-weight="bold">${name}</text>
</svg>`;
}

const films = [
  { slug: 'the-shadow-of-time', title: 'Shadow of Time', color: '#1a237e' },
  { slug: 'crimson-peak', title: 'Crimson Peak', color: '#4a0000' },
  { slug: 'starlight-express', title: 'Starlight Express', color: '#1b3a4b' },
  { slug: 'iron-fist', title: 'Iron Fist', color: '#3e2723' },
];

const seriesList = [
  { slug: 'midnight-city', title: 'Midnight City', color: '#212121' },
  { slug: 'the-heirs', title: 'The Heirs', color: '#1a1a2e' },
  { slug: 'ghost-detective', title: 'Ghost Detective', color: '#0d1b2a' },
];

const talents = [
  { slug: 'lin-xinyi', name: 'Xinyi Lin', color: '#2d3436' },
  { slug: 'chen-meiling', name: 'Meiling Chen', color: '#2c3e50' },
  { slug: 'zhang-kaiwen', name: 'Kevin Zhang', color: '#34495e' },
  { slug: 'wang-junhao', name: 'Junhao Wang', color: '#2d3436' },
  { slug: 'liu-yating', name: 'Yating Liu', color: '#2c3e50' },
  { slug: 'huang-zhiming', name: 'Zhiming Huang', color: '#34495e' },
];

const base = path.join(__dirname, '..', 'public', 'images');

films.forEach(f => {
  fs.writeFileSync(path.join(base, 'films', f.slug, 'poster.jpg'), createPosterSVG(f.title, f.color));
  fs.writeFileSync(path.join(base, 'films', f.slug, 'hero.jpg'), createHeroSVG(f.title, f.color));
});

seriesList.forEach(s => {
  fs.writeFileSync(path.join(base, 'series', s.slug, 'poster.jpg'), createPosterSVG(s.title, s.color));
  fs.writeFileSync(path.join(base, 'series', s.slug, 'hero.jpg'), createHeroSVG(s.title, s.color));
});

talents.forEach(t => {
  fs.writeFileSync(path.join(base, 'talent', t.slug, 'headshot.jpg'), createHeadshotSVG(t.name, t.color));
  for (let i = 1; i <= 3; i++) {
    fs.writeFileSync(path.join(base, 'talent', t.slug, `photo-${i}.jpg`), createHeadshotSVG(t.name + ` #${i}`, t.color));
  }
});

[1, 2, 3].forEach(i => {
  const colors = ['#1a237e', '#4a0000', '#212121'];
  const titles = ['Featured 1', 'Featured 2', 'Featured 3'];
  fs.writeFileSync(path.join(base, 'hero', `slide-${i}.jpg`), createHeroSVG(titles[i-1], colors[i-1]));
});

console.log('Placeholder images generated!');
