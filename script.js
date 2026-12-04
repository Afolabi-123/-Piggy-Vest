'use strict'

const plan = document.querySelectorAll('.plan')
console.log(plan.length, plan)

plan.forEach((plan) => {
    plan.addEventListener('mousemove',(e) => {

        const rect = plan.getBoundingClientRect();

        const y = e.clientY - rect.top;
        const x = e.clientX - rect.left;

        const centreX = rect.width / 2;
        const centreY = rect.height / 2;

        const rotateX = (centreY - y) / 20;
        const rotateY = (x - centreX) / 20;

        const shadowX = -rotateY * 2;
        const shadowY = rotateX * 2 + 20;

        plan.style.transform = `
        perspective(1000px)
        translateY(-8px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        `;

        plan.style.boxShadow = `
            ${shadowX}px ${shadowY}px 40px rgba(0, 0, 0, 0.25)
        `;
    });
    plan.addEventListener('mouseleave',() =>{
        plan.style.transform = `
        perspective(1000px)
        translateY(0)
        rotateY(0)
        rotateX(0)
        `;

        plan.style.boxShadow = 'none';
    });
})


