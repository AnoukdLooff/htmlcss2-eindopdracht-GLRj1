document.querySelector('.dropbtn').addEventListener('click', function() {
    var dropdown = document.querySelector('.dropdown');
    dropdown.classList.toggle('open');
});

document.querySelector('.subdropbtn').addEventListener('click', function(event) {
    var subdropdown = event.target.nextElementSibling;
    subdropdown.style.display = subdropdown.style.display === 'block' ? 'none' : 'block';
});
