const btn = document.getElementById('generateBtn');

btn.addEventListener('click', function () {
    const p = document.createElement('p');
    const randomNumber = Math.floor(Math.random() * 1001);

    p.textContent = randomNumber;
    document.body.appendChild(p);
});