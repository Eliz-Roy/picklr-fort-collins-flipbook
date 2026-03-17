// Initialize the flipbook after the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const bookContainer = document.getElementById('book');
  const prevButton = document.getElementById('prevBtn');
  const nextButton = document.getElementById('nextBtn');

  // Inject page elements into the container
  pages.forEach((pageHtml, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'my-page';
    // Set the cover page density to hard to give it a thicker feel
    if (index === 0) {
      wrapper.dataset.density = 'hard';
    }
    wrapper.innerHTML = pageHtml;
    bookContainer.appendChild(wrapper);
  });

  // Create PageFlip instance
  const pageFlip = new St.PageFlip(bookContainer, {
    width: 800,
    height: 500,
    size: 'fixed',
    minWidth: 315,
    maxWidth: 1000,
    minHeight: 420,
    maxHeight: 1350,
    drawShadow: true,
    flippingTime: 700,
    usePortrait: false,
    startZIndex: 0,
    autoSize: true,
    swipeDistance: 30,
    showPageCorners: true,
    disableSound: true,
    mobileScrollSupport: false,
  });

  // Load pages from HTML children
  pageFlip.loadFromHTML(document.querySelectorAll('.my-page'));

  // Setup flip sound
  const flipSound = new Audio('page-flip.mp3');
  pageFlip.on('flip', () => {
    // Reset and play sound
    flipSound.currentTime = 0;
    flipSound.play();
  });

  // Navigation buttons events
  prevButton.addEventListener('click', () => {
    pageFlip.flipPrev();
  });
  nextButton.addEventListener('click', () => {
    pageFlip.flipNext();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') pageFlip.flipPrev();
    if (e.key === 'ArrowRight') pageFlip.flipNext();
  });
});