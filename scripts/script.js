let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ' ]').classList.add('active')
            })
        }
    })
}



function animerProjets() {
    const projets = document.querySelectorAll('.projet-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            target.classList.toggle('visible', isIntersecting);
        });
    }, {
        threshold: 0,
        rootMargin: '0px 0px -30px 0px'
    });

    projets.forEach(projet => observer.observe(projet));
}


function animerCompetences() {
    const skillItems = document.querySelectorAll('.skills-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
            const progressBar = target.querySelector('.progress');

            if (!progressBar) return;

            if (isIntersecting) {
                const width = progressBar.dataset.width || '0';

                progressBar.style.transition = 'width 0.5s ease-in-out';
                progressBar.style.width = '0%';

                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
            } else {
                progressBar.style.width = '0%';
            }
        });
    }, {
        threshold: 0.5
    });

    skillItems.forEach(item => observer.observe(item));
}

document.addEventListener('DOMContentLoaded', () => {
    afficherProjets();

    setTimeout(() => {
        animerProjets();
        animerCompetences();
    }, 100);
});


menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
