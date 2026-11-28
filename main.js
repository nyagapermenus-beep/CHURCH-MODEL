
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('visitForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Our hospitality team has reserved your VIP welcome packet for Sunday.');
      form.reset();
    });
  }
  const filter = document.getElementById('seriesFilter');
  if (filter) {
    filter.addEventListener('change', () => {
      const val = filter.value;
      document.querySelectorAll('.sermon-card').forEach(card => {
        card.style.display = (val === 'all' || card.dataset.series === val) ? 'block' : 'none';
      });
    });
  }
});
