const shareButtons = Array.from(document.querySelectorAll('.js-share__button'));
const sharePopup = document.querySelector('.js-share__popup');
const shareWrapper = document.querySelector('.js-card__share');

if (sharePopup && shareButtons.length) {
  function openPopup() {
    sharePopup.classList.add('share__popup--active');
    shareButtons.forEach(b => {
      b.setAttribute('aria-expanded', 'true');
      b.classList.add('share__button--active');
    });
    sharePopup.focus();
  }

  function closePopup() {
    sharePopup.classList.remove('share__popup--active');
    shareButtons.forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.classList.remove('share__button--active');
    });
    shareButtons[0].focus();
  }

  function togglePopup() {
    const isActive = sharePopup.classList.contains('share__popup--active');
    isActive ? closePopup() : openPopup();
  }

  shareButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePopup();
    })
  });

  // Закрыть при клике вне
  document.addEventListener('click', (e) => {
    // Если попап открыт и клик вне wrapper'а — закрыть
    if (sharePopup.classList.contains('share__popup--active')) {
      const target = e.target;
      if (!shareWrapper.contains(target) && !sharePopup.contains(target)) {
        closePopup();
      }
    }
  });

  // Esc для закрытия
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sharePopup.classList.contains('share__popup--active')) {
      closePopup();
    }
  });

  // Предотвратить потерю контекста при кликах внутри попапа
  sharePopup.addEventListener('click', (e) => e.stopPropagation());
}