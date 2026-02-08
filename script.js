// ==========================================
// ROMANTIC MESSAGES DATABASE
// ==========================================

const messages = {
    beautiful: [
        "You are the softest thing that has ever happened to me. Even when life gets loud, you bring quiet to my soul.",
        "I look at you and think: how did I get so lucky? You're the kind of beautiful that goes beyond what eyes can see.",
        "Your presence makes ordinary moments feel like magic. You turn simple days into memories I'll cherish forever.",
        "There's a warmth in your smile that makes everything feel okay. You're my safe place in human form.",
        "You don't just exist in my world—you make it better, brighter, gentler. You're the best part of every day.",
        "I never believed in 'home' being a person until I met you. Now I understand—home is wherever you are.",
        "Your laugh is my favorite sound. Your happiness is my favorite sight. Your love is my favorite feeling.",
        "You make me want to be better, kinder, softer. You bring out the best in me without even trying.",
        "Every time I see you, I fall a little deeper. And I'm not scared of the depth—I'm grateful for it.",
        "You are proof that beautiful things exist. You remind me why this life is worth living."
    ],
    
    feeling: [
        "I feel grateful. Every single day, I wake up and think 'she chose me' and it still feels like a dream.",
        "I feel protective. Not in a controlling way—but in a 'I want to shield you from everything painful' way.",
        "I feel seen. You understand me in ways I didn't know I needed. You see past my walls and still stay.",
        "I feel calm when I think of you. In a chaotic world, you're my constant, my peace, my anchor.",
        "I feel proud. Proud to know you, proud to love you, proud to be the one you trust with your heart.",
        "I feel inspired. You make me want to create, to grow, to become someone worthy of your love.",
        "I feel safe telling you my fears, my dreams, my messy thoughts. You never judge—you just listen and love.",
        "I feel complete. Not because I was incomplete without you, but because with you, everything just makes sense.",
        "I feel lucky every moment I get to spend with you. Time with you never feels like enough.",
        "I feel at home. Your voice, your touch, your presence—it all feels like coming home after a long day."
    ],
    
    comfort: [
        "It's okay to not be okay. I'm here, and I'm not going anywhere. You don't have to carry this alone.",
        "You are enough. You've always been enough. On your worst days, when you feel like you're failing—you're still enough.",
        "I see you trying, and that's what matters. Progress isn't always visible, but I know you're doing your best.",
        "Bad days don't define you. They're just moments, not your whole story. Tomorrow can be different.",
        "You don't have to be strong right now. Lean on me. Let me be your strength when yours is running low.",
        "Whatever you're feeling is valid. Don't apologize for your emotions. Feel them, and know I'm here through it all.",
        "You are loved—deeply, truly, unconditionally. Nothing you do or don't do will change that.",
        "This feeling will pass. I know it's heavy right now, but storms don't last forever. Sunshine is coming.",
        "Take your time. There's no rush to feel better. Healing isn't linear, and I'll be patient with you through every step.",
        "You matter to me more than you know. Your existence makes this world better. Never doubt your worth."
    ],
    
    random: [
        "I think about you more than I probably should. And I regret none of it.",
        "If I could give you one thing, it would be the ability to see yourself the way I see you.",
        "You make me believe in gentle love—the kind that doesn't demand, but simply gives.",
        "I love the way you exist. Not just the big moments, but the quiet in-between times too.",
        "You're written in every good thing I feel. Every smile, every moment of peace—you're there.",
        "I don't need grand gestures. Just you, being you, is more than enough for me.",
        "You are my favorite notification, my favorite thought, my favorite person.",
        "I catch myself smiling at random times just thinking about you. You have that effect on me.",
        "You deserve every good thing this world has to offer. And I want to be the one who helps you find them.",
        "There's a version of me that exists only with you—softer, happier, more alive. Thank you for that.",
        "I want to know every version of you: happy, sad, angry, scared. All of you is worth loving.",
        "You make me understand what 'meant to be' means. This, us—it just feels right.",
        "I love you in ways I didn't know I was capable of. You've expanded my heart.",
        "When you're happy, I'm happy. Your joy is infectious, and I'm grateful to witness it.",
        "You are my peace in the middle of chaos. When everything feels too much, you're my calm.",
        "I don't say it enough, but thank you. Thank you for being you, for choosing me, for staying.",
        "Your existence is a gift. To the world, to me, to everyone lucky enough to know you.",
        "I hope you never forget how special you are. How loved. How cherished. How needed.",
        "You are the kind of person people write songs about. The kind worth fighting for.",
        "I want to build a life with you—full of laughter, growth, comfort, and endless love."
    ]
};

// ==========================================
// IMAGE PATHS (Update these with your images)
// ==========================================

const imagePaths = [
    'images/photo1.jpg',
    'images/photo2.jpg',
    'images/photo3.jpg',
    'images/photo4.jpg',
    'images/photo5.jpg',
    'images/photo6.jpg',
    'images/photo7.jpg',
    'images/photo8.jpg'
];

// ==========================================
// MUSIC FUNCTIONALITY
// ==========================================

let musicPlaying = false;
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');

// Optional: Add background music
// Uncomment and add audio file path to enable
/*
const backgroundMusic = new Audio('music/romantic-bg.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        backgroundMusic.pause();
        musicIcon.textContent = '🎵';
        musicPlaying = false;
    } else {
        backgroundMusic.play();
        musicIcon.textContent = '🔇';
        musicPlaying = true;
    }
});
*/

musicToggle.addEventListener('click', () => {
    musicIcon.textContent = musicIcon.textContent === '🎵' ? '🔇' : '🎵';
});

// ==========================================
// MESSAGE GENERATOR FUNCTIONALITY
// ==========================================

let lastMessage = '';
let lastImage = '';
let messageHistory = [];

function generateMessage(type) {
    const messageText = document.getElementById('messageText');
    const messageImage = document.getElementById('messageImage');
    
    // Get appropriate message array
    let messageArray = messages[type] || messages.random;
    
    // Get random message (avoid repeating the last one)
    let newMessage;
    do {
        newMessage = messageArray[Math.floor(Math.random() * messageArray.length)];
    } while (newMessage === lastMessage && messageArray.length > 1);
    
    // Get random image (avoid repeating the last one)
    let newImage;
    do {
        newImage = imagePaths[Math.floor(Math.random() * imagePaths.length)];
    } while (newImage === lastImage && imagePaths.length > 1);
    
    // Add to history
    messageHistory.push({
        message: newMessage,
        image: newImage,
        timestamp: new Date()
    });
    
    // Fade out
    messageText.style.opacity = '0';
    messageImage.style.opacity = '0';
    
    // Update content with animation
    setTimeout(() => {
        messageText.textContent = newMessage;
        messageImage.src = newImage;
        lastMessage = newMessage;
        lastImage = newImage;
        
        // Fade in
        messageText.style.opacity = '1';
        messageImage.style.opacity = '1';
        
        // Add animation class
        messageText.classList.remove('slideIn');
        void messageText.offsetWidth; // Trigger reflow
        messageText.classList.add('slideIn');
    }, 300);
}

// ==========================================
// SMOOTH SCROLL FUNCTIONALITY
// ==========================================

function scrollToMessages() {
    document.getElementById('messages').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// ==========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all gallery items and note cards
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const noteCards = document.querySelectorAll('.note-card');
    
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease-out';
        observer.observe(item);
    });
    
    noteCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});

// ==========================================
// INITIALIZE ON LOAD
// ==========================================

window.addEventListener('load', () => {
    // Set initial message image to first image
    const messageImage = document.getElementById('messageImage');
    if (imagePaths.length > 0) {
        messageImage.src = imagePaths[0];
    }
});

// ==========================================
// PARTICLE EFFECTS (Optional Enhancement)
// ==========================================

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.innerHTML = '💖';
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = '20px';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    particle.style.animation = 'particleFade 2s ease-out forwards';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 2000);
}

// Add particle effect CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFade {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
`;
document.head.appendChild(style);

// Add click particle effect to message buttons
document.addEventListener('DOMContentLoaded', () => {
    const msgButtons = document.querySelectorAll('.msg-btn');
    msgButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            createParticle(e.clientX, e.clientY);
        });
    });
});

// ==========================================
// EASTER EGG: Secret Message Counter
// ==========================================

let clickCount = 0;
const secretThreshold = 10;

document.addEventListener('DOMContentLoaded', () => {
    const msgButtons = document.querySelectorAll('.msg-btn');
    msgButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            clickCount++;
            if (clickCount === secretThreshold) {
                const messageText = document.getElementById('messageText');
                const originalMessage = messageText.textContent;
                
                messageText.textContent = "You've clicked 10 times! I love how much you want to hear from me. Here's the truth: Every word here is real. Every feeling is true. You are deeply, endlessly loved. — Pratik ❤️";
                
                setTimeout(() => {
                    clickCount = 0; // Reset counter
                }, 5000);
            }
        });
    });
});
