document.addEventListener('keydown', function (event) {
    if (event.key === 'k' || event.key === 'K') {
        console.log('Tecla K pressionada');
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }

    else if (event.key === 'm' || event.key === 'M') {
        console.log('Tecla M pressionada');
        document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
    }

    else if (event.key === 'Tab') {
        event.preventDefault();
        console.log('Tecla Tab pressionada');
        document.getElementById('').scrollIntoView({ behavior: 'smooth' });
        /* pular para próxima seção */
    }
});   