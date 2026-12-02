const dialog = document.getElementById('letter-dialog');
const openLetter = document.getElementById('open-letter');
openLetter.addEventListener('click', () => {
  dialog.showModal();
  document.body.classList.add('letter-open');
});
document.getElementById('close-letter').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('letter-open'));
dialog.addEventListener('click', (event) => {
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

const portrait = document.getElementById('portrait');
const placeholder = document.getElementById('photo-placeholder');
const changePhoto = document.getElementById('change-photo');
const photoInput = document.getElementById('photo-input');
const photoStatus = document.getElementById('photo-status');
let temporaryPhoto;
portrait.addEventListener('load', () => {
  portrait.hidden = false;
  placeholder.style.display = 'none';
  changePhoto.hidden = false;
});
portrait.addEventListener('error', () => {
  portrait.hidden = true;
  placeholder.style.display = 'flex';
  changePhoto.hidden = true;
});
// Also handle an image loaded from the browser cache before these listeners.
if (portrait.complete && portrait.naturalWidth) {
  portrait.hidden = false;
  placeholder.style.display = 'none';
  changePhoto.hidden = false;
}
changePhoto.addEventListener('click', () => photoInput.click());
photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    photoStatus.textContent = 'Please choose an image file.';
    return;
  }
  if (temporaryPhoto) URL.revokeObjectURL(temporaryPhoto);
  temporaryPhoto = URL.createObjectURL(file);
  portrait.src = temporaryPhoto;
  photoStatus.textContent = 'Photo preview added for this visit. ♡';
});

const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [];
let frame;
let lastTime;
function sizeCanvas() {
  canvas.width = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
  canvas.height = window.innerHeight * Math.min(window.devicePixelRatio || 1, 2);
  ctx.setTransform(canvas.width / window.innerWidth, 0, 0, canvas.height / window.innerHeight, 0, 0);
}
window.addEventListener('resize', sizeCanvas);
sizeCanvas();
function animate(time) {
  const delta = Math.min((time - (lastTime || time)) / 16.67, 2);
  lastTime = time;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.y < window.innerHeight + 30);
  particles.forEach(p => {
    p.x += p.vx * delta;
    p.y += p.vy * delta;
    p.vy += 0.045 * delta;
    p.angle += p.spin * delta;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .5);
    ctx.restore();
  });
  if (particles.length) frame = requestAnimationFrame(animate);
  else { frame = null; lastTime = null; }
}
document.getElementById('celebrate').addEventListener('click', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const button = document.getElementById('celebrate');
    button.textContent = '♡ Happy birthday, Sheyne!';
    return;
  }
  const colors = ['#6950ad', '#bba0da', '#f9dc6d', '#f0aa8d', '#97b6aa'];
  particles = Array.from({ length: 160 }, () => ({
    x: Math.random() * window.innerWidth, y: -20 - Math.random() * window.innerHeight * .6,
    vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3,
    size: 5 + Math.random() * 8, angle: Math.random() * Math.PI,
    spin: (Math.random() - .5) * .15, color: colors[Math.floor(Math.random() * colors.length)]
  }));
  if (!frame) frame = requestAnimationFrame(animate);
});
