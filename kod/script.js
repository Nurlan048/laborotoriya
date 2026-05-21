document.addEventListener('DOMContentLoaded', () => {
    const buton = document.getElementById('muraciet');
    
    if (buton) {
        buton.addEventListener('click', () => {
            alert('Müraciətiniz uğurla qəbul olundu!'); 
        });
    }
});