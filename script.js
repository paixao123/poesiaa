document.addEventListener('DOMContentLoaded', function () {
    const changeImageButton = document.getElementById('change-image-btn');
    const poemSection = document.getElementById('poem-section');
    const poemText = document.getElementById('poem-text');
    const images = document.querySelectorAll('.hannah-image');

    // Poema sobre suicídio
    const suicidePoem = `
        A dor é uma sombra silenciosa,  
        Que nos acompanha até o fim.  
        O peso do mundo nos afunda,  
        E não vemos mais razão para seguir.

        No escuro, encontramos a paz,  
        Mas ela vem com um preço cruel.  
        Uma decisão, um momento,  
        Que apaga a dor, mas não traz alívio.

        Por aqueles que amamos,  
        O eco da nossa ausência será eterno.  
        Não é o fim, é só o início  
        De um ciclo de sofrimento invisível.
    `;

    // Função para alterar a imagem e mostrar o poema
    changeImageButton.addEventListener('click', function () {
        // Alterar a imagem (exemplo: mudar a imagem do primeiro item)
        const randomImageIndex = Math.floor(Math.random() * images.length);
        const newImageSrc = images[randomImageIndex].src;
        
        // Exibir o poema
        poemText.textContent = suicidePoem;
        poemSection.style.display = 'block';

        // Alterar a imagem do botão (opcional)
        images.forEach(image => {
            image.style.display = 'none'; // Ocultar as imagens
        });
        images[randomImageIndex].style.display = 'block'; // Exibir a imagem selecionada
    });
});
