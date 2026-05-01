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

document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', function() {
        const parentSection = this.closest('.content-col');
        parentSection.querySelectorAll('.tag').forEach(t => t.classList.remove('tag-red'));
        this.classList.add('tag-red');
    });
});

document.querySelector('.search button').addEventListener('click', function() {
    const input = document.querySelector('.search input');
    if(input.value.trim()) {
        alert('正在搜索: ' + input.value);
    } else {
        alert('请输入搜索内容');
    }
});

document.querySelector('.search input').addEventListener('keydown', function(e) {
    if(e.key === 'Enter') {
        document.querySelector('.search button').click();
    }
});

document.querySelectorAll('.poster-card').forEach(card => {
    card.addEventListener('click', function() {
        alert('即将进入播放页面');
    });
});