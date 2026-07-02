gsap.registerPlugin(ScrollTrigger);

//Animazione iniziale sul mio nome con SplitText
var lettereTitolo = new SplitText("#titolo-nome", { type: "chars" });
var introTimeline = gsap.timeline();

introTimeline.fromTo(lettereTitolo.chars, 
    {
        opacity: 0,
        y: 100
    },
    {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.04,
        ease: "power4.out"
    }
);

// Animazione delle card quando scrollo
gsap.from('.item', {
    scrollTrigger: {
        trigger: "#moodboard-section",
        start: "top 75%",
    },
    opacity: 0, 
    y: 100,
    stagger: 0.05,
    duration: 0.8
});

// Scritte del footer che entrano dai lati
gsap.from("#graphic-title", {
    scrollTrigger: {
        trigger: "#footer-text-wrap",
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    x: "50vw",
    duration: 1.2,
    ease: "power2.out"
});

gsap.from("#multi-title", {
    scrollTrigger: {
        trigger: "#footer-text-wrap",
        start: "top 85%",
        toggleActions: "play none none reverse"
    },
    x: "-50vw",
    duration: 1.2,
    ease: "power2.out"
});
function filtraProgetti(categoriaScelta) {
    var bottoniMenu = document.querySelectorAll('.bottone-menu');
    for (var i = 0; i < bottoniMenu.length; i++) {
        bottoniMenu[i].classList.remove('attivo');
    }

    // Accendo solo il pulsante che ho cliccato io
    if (categoriaScelta === 'all') document.getElementById('btn-all').classList.add('attivo');
    if (categoriaScelta === 'branding') document.getElementById('btn-branding').classList.add('attivo');
    if (categoriaScelta === 'ui') document.getElementById('btn-ui').classList.add('attivo');

    // ciclo for e if/else
    var elencoCard = document.querySelectorAll('.project-card');
    for (var c = 0; c < elencoCard.length; c++) {
        var cardAdesso = elencoCard[c];
        var categoriaCard = cardAdesso.getAttribute('data-categoria');

        if (categoriaScelta === 'all' || categoriaCard === categoriaScelta) {
            cardAdesso.style.display = 'block';
        } else {
            cardAdesso.style.display = 'none';
        }
    }

    // Altezze pagina
    ScrollTrigger.refresh();
}