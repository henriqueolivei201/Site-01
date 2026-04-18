    const cardPositivo = document.querySelector('.pos')
    const cardNegativo = document.querySelector('.neg')

    cardPositivo.addEventListener('mouseenter', () => {
        cardPositivo.style.backgroundColor = 'green';
    })
        cardPositivo.addEventListener('mouseleave', () => {
        cardPositivo.style.backgroundColor = 'whitesmoke';
    })
    cardNegativo.addEventListener('mouseenter', () => {
        cardNegativo.style.backgroundColor = 'red'
    })
    cardNegativo.addEventListener('mouseleave', () => {
        cardNegativo.style.backgroundColor = 'whitesmoke'
    })