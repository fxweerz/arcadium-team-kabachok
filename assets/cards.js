const cards = document.querySelectorAll('.card');

function closeCards() {
  cards.forEach(card => card.classList.remove('is-open'));
}

let touchCard;
document.addEventListener('pointerdown', event => {
  const card = event.target.closest('.card');
  touchCard = event.pointerType === 'mouse' ? null : card;
  if (!card) closeCards();
});

cards.forEach(card => {
  card.addEventListener('click', event => {
    if (event.detail && touchCard === card && !card.classList.contains('is-open')) {
      event.preventDefault();
      closeCards();
      card.classList.add('is-open');
    }
    touchCard = null;
  });
});

// При публикации игрок меняет ник только в своей странице.
// При открытии с диска работают исходные подписи и обычные ссылки.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  cards.forEach(async card => {
    try {
      const response = await fetch(card.href);
      if (!response.ok) return;
      const profile = new DOMParser().parseFromString(await response.text(), 'text/html');
      const nickname = profile.querySelector('h1')?.textContent.trim();
      if (nickname) card.querySelector('.nickname').textContent = nickname;
    } catch {
      // Сохраняем подпись из HTML, если профиль временно недоступен.
    }
  });
}
