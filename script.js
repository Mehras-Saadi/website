// smooth internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    // ignore external anchors that are just "#"
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// toggle project extra info
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const cardBody = button.closest('.card-body');
      if (!cardBody) return;
      const extra = cardBody.querySelector('.extra-info');
      if (!extra) return;
      extra.classList.toggle('show');
      button.textContent = extra.classList.contains('show') ? 'کمتر' : 'جزئیات بیشتر';
    });
  });

  // clicking the whole card toggles details (nice UX)
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // ignore clicks on links or buttons
      if (e.target.closest('a') || e.target.closest('button')) return;
      const btn = card.querySelector('.toggle-btn');
      if (btn) btn.click();
    });
  });
});





  document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
      const extraInfo = button.nextElementSibling;
      extraInfo.classList.toggle('show');
      button.textContent = extraInfo.classList.contains('show') ? 'کمتر' : 'جزئیات بیشتر';
    });
  });





  document.querySelectorAll('.achievement-card img').forEach(img => {
  img.addEventListener('click', () => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = img.src;
    lightbox.style.display = 'flex';
  });
});

window.addEventListener('load', () => {
  document.getElementById('lightbox')?.addEventListener('click', e => e.currentTarget.style.display = 'none');
});




