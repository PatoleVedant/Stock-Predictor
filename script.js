function floatingShapes(){
     const colors = ['#fbbf24', '#f472b6', '#34d399', '#60a5fa', '#f87171', '#facc15', '#a78bfa'];
    const logoContainer = document.querySelector('.logo-container');
    function createShape() {
        const shape = document.createElement('div');
        shape.classList.add('floating-shape');
        const size = Math.random() * 32 + 16;
        shape.style.width = `${size}px`;
        shape.style.height = `${size}px`;
        shape.style.left = `${Math.random() * 100}%`;
        shape.style.background = colors[Math.floor(Math.random() * colors.length)];
        shape.style.animationDuration = `${6 + Math.random() * 4}s`;
        logoContainer.appendChild(shape);
        setTimeout(() => shape.remove(), 10000);
    }
    setInterval(createShape, 500);
}
floatingShapes()