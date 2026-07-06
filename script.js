// 1. Smooth Scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault(); 

        
        const name = document.getElementById('name').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        
        
        const tableNumber = Math.floor(Math.random() * 20) + 1;

        
        document.getElementById('details').innerText = 
            `Thank you, ${name}! Your table for ${guests} guests is reserved for ${date} at ${time}.`;
        document.getElementById('tableInfo').innerText = `Your assigned table is: Table #${tableNumber}`;

       
        document.getElementById('bookingForm').style.display = 'none';
        document.getElementById('confirmationMessage').style.display = 'block';
    });
}


document.querySelectorAll('.menu-item, .story-wrapper').forEach(el => {
    el.style.opacity = "0";
});