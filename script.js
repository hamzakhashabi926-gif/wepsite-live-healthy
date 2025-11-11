// ============================================
// DARK MODE FUNCTIONALITY
// ============================================

const themeToggle = document.getElementById('themeToggle');
const htmlBody = document.body;

// Check for saved theme preference or default to light mode
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    htmlBody.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

// Theme toggle event listener
themeToggle.addEventListener('click', function() {
    htmlBody.classList.toggle('dark-mode');
    
    // Update icon
    if (htmlBody.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
    
    // Add animation
    themeToggle.style.animation = 'rotate 0.6s ease-out';
    setTimeout(() => {
        themeToggle.style.animation = '';
    }, 600);
});

// ============================================
// TAB SWITCHING FUNCTIONALITY
// ============================================

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

function switchTab(tabId) {
    // Remove active class from all tabs and contents
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Add active class to clicked button and corresponding content
    const activeButton = document.querySelector(`[data-tab="${tabId}"]`);
    const activeContent = document.getElementById(tabId);
    
    if (activeButton && activeContent) {
        activeButton.classList.add('active');
        activeContent.classList.add('active');
        
        // Smooth scroll to content
        setTimeout(() => {
            activeContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// Add click event listeners to all tab buttons
tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        switchTab(tabId);
    });
});

// Set home tab as active by default
window.addEventListener('load', function() {
    switchTab('home');
});

// ============================================
// SUGGESTION FORM FUNCTIONALITY
// ============================================

const suggestForm = document.getElementById('suggestForm');
const suggestionText = document.getElementById('suggestionText');
const suggestFeedback = document.getElementById('suggestFeedback');

if (suggestForm) {
    suggestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const text = suggestionText.value.trim();
        
        if (text.length > 0) {
            // Show success message
            suggestFeedback.textContent = 'شكراً على تجربتك في الموقع! تم استلام اقتراحك بنجاح.';
            suggestFeedback.classList.remove('hidden');
            
            // Add animation
            suggestFeedback.style.animation = 'slideInUp 0.5s ease-out';
            
            // Clear form
            suggestionText.value = '';
            
            // Hide message after 4 seconds
            setTimeout(() => {
                suggestFeedback.classList.add('hidden');
            }, 4000);
        }
    });
}

// ============================================
// STAR RATING FUNCTIONALITY
// ============================================

const ratingQuestions = document.querySelectorAll('.rating-question');
const submitRatingBtn = document.getElementById('submitRating');
const ratingSubmitFeedback = document.getElementById('ratingSubmitFeedback');

// Store ratings
const ratings = {
    1: null,
    2: null,
    3: null,
    4: null
};

// Feedback messages for different ratings
const feedbackMessages = {
    1: 'شكراً على رأيك!',
    2: 'نقدر تقييمك!',
    3: 'ممتاز!',
    4: 'رائع جداً!',
    5: 'شكراً لك! 🎉'
};

// Add star rating functionality
ratingQuestions.forEach((question, index) => {
    const starsContainer = question.querySelector('.stars-container');
    const stars = starsContainer.querySelectorAll('.star');
    const feedback = question.querySelector('.rating-feedback');
    const questionNum = index + 1;
    
    stars.forEach(star => {
        star.addEventListener('click', function(e) {
            e.preventDefault();
            
            const value = parseInt(this.getAttribute('data-value'));
            ratings[questionNum] = value;
            
            // Update star appearance
            stars.forEach((s, i) => {
                if (i < value) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            
            // Show feedback message
            feedback.textContent = feedbackMessages[value];
            feedback.classList.remove('hidden');
            feedback.style.animation = 'slideInUp 0.4s ease-out';
            
            // Hide feedback after 2 seconds
            setTimeout(() => {
                feedback.classList.add('hidden');
            }, 2000);
        });
        
        // Add hover animation
        star.addEventListener('mouseenter', function() {
            const hoverValue = parseInt(this.getAttribute('data-value'));
            stars.forEach((s, i) => {
                if (i < hoverValue) {
                    s.style.opacity = '0.8';
                    s.style.transform = 'scale(1.2)';
                } else {
                    s.style.opacity = '0.5';
                }
            });
        });
        
        star.addEventListener('mouseleave', function() {
            stars.forEach(s => {
                s.style.opacity = '';
                s.style.transform = '';
            });
        });
    });
});

// Submit rating functionality
if (submitRatingBtn) {
    submitRatingBtn.addEventListener('click', function() {
        // Check if all questions are rated
        const allRated = Object.values(ratings).every(r => r !== null);
        
        if (allRated) {
            // Show success message
            ratingSubmitFeedback.textContent = 'شكراً لتقييمك! سيساعدنا هذا في تحسين الموقع.';
            ratingSubmitFeedback.classList.remove('hidden');
            ratingSubmitFeedback.style.animation = 'slideInUp 0.5s ease-out';
            
            // Reset ratings after 3 seconds
            setTimeout(() => {
                // Clear all ratings
                Object.keys(ratings).forEach(key => {
                    ratings[key] = null;
                });
                
                // Remove active class from all stars
                const allStars = document.querySelectorAll('.star');
                allStars.forEach(star => {
                    star.classList.remove('active');
                });
                
                // Hide feedback message
                ratingSubmitFeedback.classList.add('hidden');
            }, 3000);
        } else {
            // Show error message
            ratingSubmitFeedback.textContent = 'يرجى تقييم جميع الأسئلة أولاً!';
            ratingSubmitFeedback.classList.remove('hidden');
            ratingSubmitFeedback.style.animation = 'shake 0.5s ease-out';
            
            // Hide message after 3 seconds
            setTimeout(() => {
                ratingSubmitFeedback.classList.add('hidden');
            }, 3000);
        }
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all item cards
document.addEventListener('DOMContentLoaded', function() {
    const itemCards = document.querySelectorAll('.item-card');
    itemCards.forEach(card => {
        observer.observe(card);
    });
});

// ============================================
// BUTTON HOVER ANIMATIONS
// ============================================

const allButtons = document.querySelectorAll('button');

allButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        if (!this.classList.contains('theme-btn')) {
            this.style.animation = 'bounce 0.5s ease-out';
        }
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.animation = '';
    });
});

// ============================================
// PAGE LOAD ANIMATION
// ============================================

window.addEventListener('load', function() {
    // Add fade-in animation to main content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.animation = 'fadeIn 0.8s ease-out';
    }
    
    // Add staggered animation to tab buttons
    tabButtons.forEach((btn, index) => {
        btn.style.animation = `fadeIn 0.6s ease-out ${0.1 * index}s both`;
    });
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', function(e) {
    // Tab navigation with arrow keys
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const currentActive = document.querySelector('.tab-btn.active');
        const allButtons = Array.from(document.querySelectorAll('.tab-btn'));
        const currentIndex = allButtons.indexOf(currentActive);
        
        let nextIndex;
        if (e.key === 'ArrowRight') {
            nextIndex = (currentIndex + 1) % allButtons.length;
        } else {
            nextIndex = (currentIndex - 1 + allButtons.length) % allButtons.length;
        }
        
        const nextButton = allButtons[nextIndex];
        const tabId = nextButton.getAttribute('data-tab');
        switchTab(tabId);
    }
});

// ============================================
// SMOOTH TRANSITIONS
// ============================================

// Add transition class to body for smooth theme switching
htmlBody.style.transition = 'background 0.3s ease, color 0.3s ease';

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Add focus styles for keyboard navigation
const focusableElements = document.querySelectorAll('button, textarea, a');

focusableElements.forEach(element => {
    element.addEventListener('focus', function() {
        this.style.outline = '2px solid #3288bd';
        this.style.outlineOffset = '2px';
    });
    
    element.addEventListener('blur', function() {
        this.style.outline = '';
        this.style.outlineOffset = '';
    });
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Add any resize-specific logic here
}, 250));

// ============================================
// INITIALIZATION
// ============================================

console.log('✅ All scripts loaded successfully!');
console.log('🌙 Dark mode support: Enabled');
console.log('📑 Tab switching: Enabled');
console.log('⭐ Star rating system: Enabled');
console.log('✨ Animations: Enabled');
