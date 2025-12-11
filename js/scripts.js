let card = document.getElementById('e-card');
let cardText = document.getElementById('card-text');
let toggleBtn = document.getElementById('toggle-btn');
let updateBtn = document.getElementById('update-btn');

// 1. Change card color on click
card.addEventListener('click', () => {
    card.style.backgroundColor = card.style.backgroundColor === 'darkblue' ? 'darkred' : 'darkblue';
});

// 2. Display a message when the card is hovered
card.addEventListener('mouseenter', () => {
    cardText.textContent = 'You hovered over the card!';
});
card.addEventListener('mouseleave', () => {
    cardText.textContent = 'Hello World!!';
});

// 3. Toggle card visibility
toggleBtn.addEventListener('click', () => {
    card.style.display = card.style.display === 'none' ? 'flex' : 'none';
});

// 4. Update the card content
updateBtn.addEventListener('click', () => {
    cardText.textContent = 'The card text has been updated!';
});