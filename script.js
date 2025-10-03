// script.js
document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('learn-more-btn');
    
    button.addEventListener('click', function() {
        // Simula una alerta o modal simple para "descubrir más"
        alert('¡Mini Tachini es tu aliado en el reciclaje! Visita nuestro puesto para más detalles y ¡empieza a mantener el mundo limpio hoy!');
        
        // Opcional: Podrías agregar animaciones o redirección aquí
        button.style.backgroundColor = '#45a049';
        setTimeout(() => {
            button.style.backgroundColor = '#4CAF50';
        }, 300);
    });
    
    // Animación simple al cargar la página: fade-in para secciones
    const sections = document.querySelectorAll('.intro-section, .main-text, .what-is-section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        setTimeout(() => {
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200);
    });
});