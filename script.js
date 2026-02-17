document.addEventListener('DOMContentLoaded', function () {
  // Cherry Blossom Animation
  const cherryBlossoms = document.getElementById('cherry-blossoms');
  const createCherryBlossom = () => {
    const blossom = document.createElement('div');
    blossom.classList.add('cherry-blossom');
    blossom.style.left = `${Math.random() * 100}%`;
    blossom.style.animationDuration = `${15 + Math.random() * 10}s`;
    blossom.style.opacity = Math.random() * 0.7 + 0.3;
    cherryBlossoms.appendChild(blossom);

    setTimeout(() => {
      blossom.remove();
    }, 15000);
  };

  setInterval(createCherryBlossom, 300);
  for (let i = 0; i < 20; i++) {
    setTimeout(createCherryBlossom, i * 100);
  }

  // Trending Products Carousel
  const trendingProducts = document.getElementById('trending-products');
  const prevTrending = document.getElementById('prev-trending');
  const nextTrending = document.getElementById('next-trending');
  let currentPosition = 0;
  const productWidth = trendingProducts.querySelector('div').offsetWidth + 24; // width + gap

  prevTrending.addEventListener('click', () => {
    currentPosition = Math.min(currentPosition + productWidth, 0);
    trendingProducts.style.transform = `translateX(${currentPosition}px)`;
  });

  nextTrending.addEventListener('click', () => {
    const maxScroll = -(
      trendingProducts.scrollWidth - trendingProducts.parentElement.offsetWidth
    );
    currentPosition = Math.max(currentPosition - productWidth, maxScroll);
    trendingProducts.style.transform = `translateX(${currentPosition}px)`;
  });

  // Countdown Timer
  function updateCountdown() {
    const now = new Date();
    const targetDate = new Date(now);
    targetDate.setDate(now.getDate() + 2);
    targetDate.setHours(18, 45, 22);

    const diff = targetDate - now;

    if (diff <= 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days
      .toString()
      .padStart(2, '0');
    document.getElementById('hours').textContent = hours
      .toString()
      .padStart(2, '0');
    document.getElementById('minutes').textContent = minutes
      .toString()
      .padStart(2, '0');
    document.getElementById('seconds').textContent = seconds
      .toString()
      .padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Back to Top Button
  const backToTopButton = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.remove('opacity-0', 'invisible');
      backToTopButton.classList.add('opacity-100', 'visible');
    } else {
      backToTopButton.classList.remove('opacity-100', 'visible');
      backToTopButton.classList.add('opacity-0', 'invisible');
    }
  });

  backToTopButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
