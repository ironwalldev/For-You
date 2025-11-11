function showMessage() {
  const msg = document.getElementById('message');
  msg.classList.toggle('hidden');
}

// Floating hearts
const hearts = document.querySelector('.hearts');
setInterval(() => {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 3 + Math.random() * 2 + 's';
  heart.style.background = `hsl(${Math.random() * 50 + 330}, 100%, 75%)`;
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}, 300);

// Music play after interaction (for browsers that block autoplay)
document.body.addEventListener('click', () => {
  const music = document.getElementById('bgMusic');
  music.play();
});
