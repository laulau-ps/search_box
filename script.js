const searchForm = document.getElementById('search-form');
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');

searchBtn.addEventListener('click', () => {
    const isActive = searchForm.classList.toggle('active');
    
    searchBtn.setAttribute('aria-expanded', isActive);

    if (isActive) {
        searchInput.focus();
    } else {
        searchInput.value = '';
    }
});