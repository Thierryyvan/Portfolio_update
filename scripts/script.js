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
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.2
    });

    projets.forEach((projet) => {
        observer.observe(projet);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    afficherProjets();
    setTimeout(animerProjets, 100); 
    const skillItems = document.querySelectorAll('.skills-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            const skillItem = entry.target;
            const progressBar = skillItem.querySelector('.progress');
            
            if (progressBar) {
                const width = progressBar.getAttribute('data-width') || '0';
                progressBar.style.width = '0%';
                progressBar.style.transition = 'width 0.5s ease-in-out';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
            }
            } else {
                const skillItem = entry.target;
                const progressBar = skillItem.querySelector('.progress');
            
            if (progressBar) {
                progressBar.style.width = '0%';
            }
            }
        });
    }, { threshold: 0.5 });

        skillItems.forEach((item) => {
        observer.observe(item);
        });
});

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
