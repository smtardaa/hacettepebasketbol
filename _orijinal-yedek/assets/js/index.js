const scrollLinks = document.querySelectorAll('.scroll-link');

scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); 

        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const header = document.querySelector('.header');
            const headerHeight = header ? header.offsetHeight : 0;

            const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;

            const scrollTo = elementPosition - headerHeight;

            window.scrollTo({
                top: scrollTo,
                behavior: 'smooth'
            });
        }
    });
});

