window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const windowHeight = window.innerHeight;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        
        // 画面の8割くらいまでスクロールされたら表示
        if (sectionTop < windowHeight * 0.8) {
            section.classList.add('is-show');
        }
    });
});
