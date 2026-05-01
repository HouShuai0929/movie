document.querySelectorAll('.line-tags').forEach(group => {
    group.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('click', function() {
            group.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const line = group.closest('.select-box').querySelector('[data-line]');
            const lineName = this.textContent;
            console.log('切换线路:', lineName);
        });
    });
});