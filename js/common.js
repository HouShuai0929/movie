fetch('components/header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('header').innerHTML = data;
        initNavActive();
        initSearch();
    });

fetch('components/footer.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('footer').innerHTML = data;
    });

function initNavActive() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            document.querySelectorAll('.nav a').forEach(a => a.classList.remove('active'));
            link.classList.add('active');
        }
    });

    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
            }
            document.querySelectorAll('.nav a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function initSearch() {
    const searchBtn = document.querySelector('.search button');
    const searchInput = document.querySelector('.search input');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            if (searchInput.value.trim()) {
                alert('正在搜索: ' + searchInput.value);
            } else {
                alert('请输入搜索内容');
            }
        });

        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
}

document.addEventListener('click', function(e) {
    if (e.target.closest('.poster-card')) {
        const card = e.target.closest('.poster-card');
        window.location.href = 'detail.html';
    }
});

document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', function() {
        const parent = this.closest('.filter-tags, .sort-box');

        if (parent) {
            parent.querySelectorAll('.tag').forEach(t => t.classList.remove('tag-red'));
            this.classList.add('tag-red');
        } else {
            const contentCol = this.closest('.content-col');
            if (contentCol) {
                contentCol.querySelectorAll('.tag').forEach(t => t.classList.remove('tag-red'));
                this.classList.add('tag-red');
            }
        }
    });
});