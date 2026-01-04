// Check if page is loaded
window.addEventListener('load', function() {
    console.log('Page fully loaded');
    console.log('Landing page exists:', !!document.getElementById('landingPage'));
    console.log('Gallery page exists:', !!document.getElementById('galleryPage'));
    console.log('Enter button exists:', !!document.querySelector('.enter-button'));
});

// Navigation functions
function goToGallery() {
    console.log('goToGallery function called');
    
    const landingPage = document.getElementById('landingPage');
    const galleryPage = document.getElementById('galleryPage');
    
    if (!landingPage) {
        console.error('Landing page not found');
        return;
    }
    
    if (!galleryPage) {
        console.error('Gallery page not found');
        return;
    }
    
    console.log('Hiding landing page, showing gallery page');
    landingPage.style.display = 'none';
    galleryPage.style.display = 'block';
    
    // Reset any previous transforms
    galleryPage.style.opacity = '1';
    galleryPage.style.transform = 'translateX(0)';
    
    console.log('Navigation completed');
}

function goToLanding() {
    const galleryPage = document.getElementById('galleryPage');
    const anniversaryPage = document.getElementById('anniversaryPage');
    
    // Hide any visible page
    if (galleryPage.style.display !== 'none') {
        galleryPage.style.transition = 'all 0.5s ease';
        galleryPage.style.opacity = '0';
        galleryPage.style.transform = 'translateX(100%)';
    }
    
    if (anniversaryPage.style.display !== 'none') {
        anniversaryPage.style.transition = 'all 0.5s ease';
        anniversaryPage.style.opacity = '0';
        anniversaryPage.style.transform = 'translateX(100%)';
    }
    
    setTimeout(() => {
        document.getElementById('galleryPage').style.display = 'none';
        document.getElementById('anniversaryPage').style.display = 'none';
        document.getElementById('landingPage').style.display = 'flex';
    }, 500);
}

function goToAnniversary() {
    document.getElementById('galleryPage').style.display = 'none';
    document.getElementById('anniversaryPage').style.display = 'block';
    
    // Add entrance animation
    const anniversaryPage = document.getElementById('anniversaryPage');
    anniversaryPage.style.opacity = '0';
    anniversaryPage.style.transform = 'translateX(100%)';
    
    setTimeout(() => {
        anniversaryPage.style.transition = 'all 0.5s ease';
        anniversaryPage.style.opacity = '1';
        anniversaryPage.style.transform = 'translateX(0)';
    }, 50);
    
    // Create celebration effect
    createCelebrationEffect();
}

// Message data for each photo
const messages = {
    1: {
        title: "08-09-22",
        message: "I still remember kung paano tayo nag puyat para lang mapaamin ang isa't-isa. That day changed my life forever."
    },
    2: {
        title: "You make me happy",
        message: "Thank you for the love and care, thank you for making me feel what it's like to be truly love. You became my peace, comfort and home."
    },
    3: {
        title: "Our bonding Together 🌟",
        message: "Every bonding with you is perfect, 'll wait until mag bonding tayo ulit"
    },
    4: {
        title: "Missed Moments ✨",
        message: "i miss your chats, our video calls always kahit hindi nag uusap, i miss our chika and also tampuhan. Nammiss ko na yon sobra! "
    },
    5: {
        title: "My safe place",
        message: " Thank you for being my safe place, na kahit anong rant ko hindi ka nagrereklamo. Salamat sa pag intindi sa lahat. "
    },
    6: {
        title: "My Future",
        message: "Can,t wait to see you grow, lalo na spiritually. Ngayon palang proud na proud nako sayo my FUTURE MS/REGULAR PIONEER."
    },
    7: {
        title: "My Heart's Home 🏠",
        message: "I have loved you with an everlasting love - Jer. 31:3."
    },
    8: {
        title: "Always & Forever ♾️",
        message: "Mahal ko, i will wait for you until the day you ask me AKO PA RIN BA? and kahit ilang taon pa my heart will say YES. i will always choose you. Mahal na mahal kita!💖"
    }
};

// Show message popup
function showMessage(photoId) {
    const popup = document.getElementById('messagePopup');
    const title = document.getElementById('popupTitle');
    const message = document.getElementById('popupMessage');
    
    const data = messages[photoId];
    title.textContent = data.title;
    message.textContent = data.message;
    
    popup.style.display = 'flex';
    
    // Add entrance animation
    const content = popup.querySelector('.popup-content');
    content.style.transform = 'scale(0.8) translateY(50px)';
    content.style.opacity = '0';
    
    setTimeout(() => {
        content.style.transition = 'all 0.3s ease-out';
        content.style.transform = 'scale(1) translateY(0)';
        content.style.opacity = '1';
    }, 50);
    
    // Create heart burst effect
    createHeartBurst();
}

// Close message popup
function closeMessage() {
    const popup = document.getElementById('messagePopup');
    const content = popup.querySelector('.popup-content');
    
    content.style.transition = 'all 0.3s ease-in';
    content.style.transform = 'scale(0.8) translateY(50px)';
    content.style.opacity = '0';
    
    setTimeout(() => {
        popup.style.display = 'none';
    }, 300);
}

// Create heart burst effect
function createHeartBurst() {
    const hearts = ['💕', '💖', '💗', '💝', '❤️'];
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '100vh';
            heart.style.fontSize = '1.5rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            heart.style.animation = 'floatUp 3s ease-out forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 200);
    }
}

// Add interactive animations and effects
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    // Ensure button click works - multiple approaches
    const enterButton = document.querySelector('.enter-button');
    if (enterButton) {
        console.log('Enter button found, adding event listener');
        
        // Remove any existing onclick to avoid conflicts
        enterButton.removeAttribute('onclick');
        
        // Add click event listener
        enterButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Button clicked via event listener');
            goToGallery();
        });
        
        // Also add touch event for mobile
        enterButton.addEventListener('touchend', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Button touched');
            goToGallery();
        });
    } else {
        console.error('Enter button not found!');
    }
    
    // Add floating hearts to landing page
    function createLandingHeart() {
        if (document.getElementById('landingPage').style.display === 'none') return;
        
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.fontSize = '1.2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1';
        heart.style.animation = 'floatUp 6s ease-out forwards';
        heart.style.opacity = '0.7';
        
        document.querySelector('.floating-hearts').appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }
    
    // Create floating hearts periodically on landing page
    setInterval(createLandingHeart, 2000);
    
    // Add CSS for floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add touch feedback for photo items
    const photoItems = document.querySelectorAll('.photo-item');
    photoItems.forEach(item => {
        item.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        item.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = 'scale(1.05)';
            }, 100);
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
        });
    });
    
    // Add smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Prevent body scroll when popup is open
    const popup = document.getElementById('messagePopup');
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                if (popup.style.display === 'flex') {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = 'auto';
                }
            }
        });
    });
    
    observer.observe(popup, { attributes: true });
});
// Create celebration effect
function createCelebrationEffect() {
    const celebrationEmojis = ['🎉', '🎊', '💖', '✨', '🥳', '💕', '🎈', '🌟'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
            emoji.style.position = 'fixed';
            emoji.style.left = Math.random() * 100 + 'vw';
            emoji.style.top = '100vh';
            emoji.style.fontSize = '2rem';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '999';
            emoji.style.animation = 'floatUp 4s ease-out forwards';
            
            document.body.appendChild(emoji);
            
            setTimeout(() => {
                emoji.remove();
            }, 4000);
        }, i * 300);
    }
}