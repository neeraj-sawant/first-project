document.addEventListener('DOMContentLoaded', () => {
  fetch('data/services.json')
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(services => {
      const row = document.getElementById('services-row');
      if (!row) return;
      services.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-lg-6';
        col.innerHTML = `
          <div class="service-item">
            <i class="${item.icon}"></i>
            <h4>${item.title}</h4>
            <p>${item.description}</p>
          </div>
        `;
        row.appendChild(col);
      });
    })
    .catch(err => {
      console.error('Failed to load services:', err);
    });
});
