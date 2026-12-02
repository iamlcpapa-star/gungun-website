// Main JavaScript file for the Gungun website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    initAnimations();

    // Load saved messages if any
    loadMessages();
});

// Navigation function
function navigateTo(page) {
    window.location.href = page;
}

// Animation initialization
function initAnimations() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.link-card, .card-section');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Heart click animation
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'heartbeat 1.5s ease-in-out infinite';
            }, 100);
        });
    });
}

// Messages functionality
function loadMessages() {
    const savedMessages = localStorage.getItem('gungunMessages');
    if (savedMessages) {
        const messages = JSON.parse(savedMessages);
        displayMessages(messages);
    }
}

function saveMessages(messages) {
    localStorage.setItem('gungunMessages', JSON.stringify(messages));
}

function addMessage() {
    const input = document.getElementById('messageInput');
    const container = document.getElementById('messagesContainer');
    const text = input.value.trim();

    if (text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-item';
        messageDiv.innerHTML = `
            <span class="gungun-name">Gungun,</span> ${text}
            <button class="delete-btn" onclick="deleteMessage(this)">×</button>
        `;
        container.appendChild(messageDiv);
        input.value = '';
        container.scrollTop = container.scrollHeight;

        // Save messages
        saveMessages(Array.from(container.children).map(el => el.innerHTML));
    }
}

function deleteMessage(button) {
    const messageItem = button.parentElement;
    messageItem.remove();

    // Save messages
    const container = document.getElementById('messagesContainer');
    saveMessages(Array.from(container.children).map(el => el.innerHTML));
}

// Typing animation
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    const type = () => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    type();
}

// Share functionality
function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: 'For My Gungun',
            text: "It's a special page made just for you, Gungun!",
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard! Share it with a smile!');
    }
}

// Download love letters
function downloadLetter() {
    const letterContent = `Dear Gungun,

My love, my world, my everything...

[Add your personalized message here]

With all my heart,
Your forever love`;

    const blob = new Blob([letterContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'love-letter-for-gungun.txt';
    a.click();
    URL.revokeObjectURL(url);
}