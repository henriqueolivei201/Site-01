    const cardPositivo = document.querySelector('.pos')
    const cardNegativo = document.querySelector('.neg')
    const cardExp = document.querySelector('.exp')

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
    cardExp.addEventListener('mouseenter', () => {
        cardExp.style.backgroundColor ='#06B6D4'
    } )
    cardExp.addEventListener('mouseleave', () => {
        cardExp.style.backgroundColor = 'whitesmoke'
    })