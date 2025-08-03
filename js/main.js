// =================== TIDALTRIPS MAIN JAVASCRIPT ===================
// Professional travel website with GSAP animations, interactions, and effects

// =================== GSAP INITIALIZATION ===================
gsap.registerPlugin(ScrollTrigger);

// =================== GLOBAL VARIABLES ===================
let isScrolling = false;
let scrollTimeout;

// =================== DOM CONTENT LOADED ===================
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeSearch();
    initializeModal();
    initializeRippleEffects();
    initializeParallax();
    initializeMobileMenu();
    initializeIntersectionObserver();
    initializeDropdowns();
    
    // Show the page after everything is loaded
    document.body.style.opacity = '1';
});

// =================== GSAP ANIMATIONS ===================
function initializeAnimations() {
    // Fade up animation for elements with data-anim="fade-up"
    const fadeElements = document.querySelectorAll('[data-anim="fade-up"]');
    
    fadeElements.forEach((element, index) => {
        // Initial state
        gsap.set(element, {
            opacity: 0,
            y: 40
        });
        
        // Animation
        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 0.63,
            ease: "power3.out",
            delay: index * 0.1,
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });
    
    // Hero content animation
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        gsap.fromTo(heroContent, 
            {
                opacity: 0,
                y: 50
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.84,
                ease: "power3.out",
                delay: 0.21
            }
        );
    }
    
    // Destination cards stagger animation
    const destinationCards = document.querySelectorAll('.destination-card');
    if (destinationCards.length > 0) {
        gsap.fromTo(destinationCards,
            {
                opacity: 0,
                y: 30,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.56,
                ease: "power2.out",
                stagger: 0.14,
                scrollTrigger: {
                    trigger: ".destination-grid",
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }
}

// =================== NAVIGATION FUNCTIONALITY ===================
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 72; // Account for navbar height
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =================== MOBILE MENU ===================
function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinkItems = document.querySelectorAll('.nav-link');
        navLinkItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

// =================== SEARCH FUNCTIONALITY ===================
function initializeSearch() {
    const searchForm = document.getElementById('searchForm');
    const destinationInput = document.getElementById('destination');
    const datesInput = document.getElementById('dates');
    const travelersSelect = document.getElementById('travelers');
    const suggestionsDiv = document.getElementById('suggestions');
    
    // Sample destinations for autocomplete
    const destinations = [
        'Bali, Indonesia', 'Kyoto, Japan', 'Azores, Portugal', 'Rome, Italy',
        'Paris, France', 'Tokyo, Japan', 'New York, USA', 'London, UK',
        'Barcelona, Spain', 'Amsterdam, Netherlands', 'Dubai, UAE',
        'Sydney, Australia', 'Bangkok, Thailand', 'Singapore',
        'Santorini, Greece', 'Reykjavik, Iceland', 'Lisbon, Portugal'
    ];
    
    // Destination autocomplete
    if (destinationInput && suggestionsDiv) {
        destinationInput.addEventListener('input', (e) => {
            const value = e.target.value.toLowerCase();
            suggestionsDiv.innerHTML = '';
            
            if (value.length > 1) {
                const matches = destinations.filter(dest => 
                    dest.toLowerCase().includes(value)
                );
                
                if (matches.length > 0) {
                    suggestionsDiv.style.display = 'block';
                    matches.slice(0, 5).forEach(match => {
                        const suggestion = document.createElement('div');
                        suggestion.className = 'suggestion-item';
                        suggestion.textContent = match;
                        suggestion.style.cssText = `
                            padding: 0.5rem 0.8rem;
                            cursor: pointer;
                            border-bottom: 1px solid #eee;
                            transition: background-color 0.2s;
                        `;
                        
                        suggestion.addEventListener('mouseenter', () => {
                            suggestion.style.backgroundColor = '#f8f9fa';
                        });
                        
                        suggestion.addEventListener('mouseleave', () => {
                            suggestion.style.backgroundColor = 'transparent';
                        });
                        
                        suggestion.addEventListener('click', () => {
                            destinationInput.value = match;
                            suggestionsDiv.style.display = 'none';
                        });
                        
                        suggestionsDiv.appendChild(suggestion);
                    });
                }
            } else {
                suggestionsDiv.style.display = 'none';
            }
        });
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!destinationInput.contains(e.target) && !suggestionsDiv.contains(e.target)) {
                suggestionsDiv.style.display = 'none';
            }
        });
    }
    
    // Enhanced date input functionality
    if (datesInput) {
        // Remove readonly attribute to make it fully editable
        datesInput.removeAttribute('readonly');
        
        // Add placeholder for better UX
        datesInput.placeholder = 'e.g. Dec 15 - Dec 22';
        
        // Add input validation and formatting
        datesInput.addEventListener('input', (e) => {
            // Allow users to type freely but provide helpful feedback
            const value = e.target.value;
            
            // Basic validation for date range format
            if (value.length > 0 && !value.includes('-') && value.length > 10) {
                // Suggest adding a dash for date range
                if (!value.includes(' - ') && value.split(' ').length >= 4) {
                    const words = value.split(' ');
                    const midpoint = Math.floor(words.length / 2);
                    const suggested = words.slice(0, midpoint).join(' ') + ' - ' + words.slice(midpoint).join(' ');
                    e.target.value = suggested;
                }
            }
        });
        
        // Add focus styling
        datesInput.addEventListener('focus', () => {
            datesInput.parentElement.classList.add('focused');
        });
        
        datesInput.addEventListener('blur', () => {
            datesInput.parentElement.classList.remove('focused');
        });
        
        // Optional: Add a simple date picker on click (but don't auto-fill)
        datesInput.addEventListener('click', (e) => {
            // Only show date picker helper if input is empty
            if (!datesInput.value.trim()) {
                showDateHelper(datesInput);
            }
        });
    }
    
    // Search form submission
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                destination: destinationInput.value,
                dates: datesInput.value,
                travelers: travelersSelect.value
            };
            
            // Show loading state
            const submitButton = searchForm.querySelector('.search-submit');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<span>Searching...</span>';
            submitButton.disabled = true;
            
            // Simulate search (in real app, this would be an API call)
            setTimeout(() => {
                alert(`Searching for trips to ${formData.destination} for ${formData.travelers} traveler(s) on ${formData.dates}`);
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
}

// =================== RIPPLE EFFECT ===================
function initializeRippleEffects() {
    const rippleButtons = document.querySelectorAll('[data-ripple]');
    
    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
            `;
            
            // Remove existing ripples
            const existingRipple = button.querySelector('.ripple');
            if (existingRipple) {
                existingRipple.remove();
            }
            
            button.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// =================== PARALLAX SCROLLING ===================
function initializeParallax() {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            if (!isScrolling) {
                requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    const rate = scrolled * -0.35;
                    
                    // Apply parallax to hero background
                    hero.style.transform = `translateY(${rate}px)`;
                    
                    isScrolling = false;
                });
                isScrolling = true;
            }
        });
    }
}

// =================== MODAL FUNCTIONALITY ===================
function initializeModal() {
    const modal = document.getElementById('videoModal');
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modalClose = document.querySelectorAll('[data-close-modal]');
    const videoContainer = modal?.querySelector('iframe');
    
    // Open modal
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal');
            const targetModal = document.getElementById(modalId);
            
            if (targetModal) {
                targetModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // Load video (placeholder URL - replace with actual video)
                if (videoContainer) {
                    videoContainer.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
                }
                
                // Animate modal in
                gsap.fromTo(targetModal.querySelector('.modal-content'),
                    { scale: 0.8, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" }
                );
            }
        });
    });
    
    // Close modal
    modalClose.forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            
            // Stop video
            if (videoContainer) {
                videoContainer.src = '';
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            if (videoContainer) {
                videoContainer.src = '';
            }
        }
    });
}

// =================== INTERSECTION OBSERVER ===================
function initializeIntersectionObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);
    
    // Observe destination cards for enhanced animations
    const cards = document.querySelectorAll('.destination-card');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// =================== DROPDOWN FUNCTIONALITY ===================
function initializeDropdowns() {
    const notificationTrigger = document.getElementById('notificationTrigger');
    const messageTrigger = document.getElementById('messageTrigger');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const messageDropdown = document.getElementById('messageDropdown');
    
    // Notification dropdown
    if (notificationTrigger && notificationDropdown) {
        notificationTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // Close message dropdown if open
            messageDropdown?.classList.remove('active');
            
            // Toggle notification dropdown
            notificationDropdown.classList.toggle('active');
            
            // Animate dropdown
            if (notificationDropdown.classList.contains('active')) {
                gsap.fromTo(notificationDropdown.querySelector('.dropdown-menu'),
                    { opacity: 0, y: -10 },
                    { opacity: 1, y: 0, duration: 0.21, ease: "power2.out" }
                );
            }
        });
    }
    
    // Message dropdown
    if (messageTrigger && messageDropdown) {
        messageTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // Close notification dropdown if open
            notificationDropdown?.classList.remove('active');
            
            // Toggle message dropdown
            messageDropdown.classList.toggle('active');
            
            // Animate dropdown
            if (messageDropdown.classList.contains('active')) {
                gsap.fromTo(messageDropdown.querySelector('.dropdown-menu'),
                    { opacity: 0, y: -10 },
                    { opacity: 1, y: 0, duration: 0.21, ease: "power2.out" }
                );
            }
        });
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!notificationDropdown?.contains(e.target)) {
            notificationDropdown?.classList.remove('active');
        }
        if (!messageDropdown?.contains(e.target)) {
            messageDropdown?.classList.remove('active');
        }
    });
    
    // Close dropdowns on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            notificationDropdown?.classList.remove('active');
            messageDropdown?.classList.remove('active');
        }
    });
    
    // Add click handlers for notification items
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.remove('unread');
            // In a real app, you'd mark as read in the backend
            updateNotificationBadge();
        });
    });
    
    // Add click handlers for message items
    const messageItems = document.querySelectorAll('.message-item');
    messageItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.remove('unread');
            // In a real app, you'd mark as read in the backend
            updateMessageBadge();
        });
    });
}

// =================== DATE HELPER FUNCTION ===================
function showDateHelper(input) {
    // Create a simple date suggestion helper
    const suggestions = [
        'Dec 15 - Dec 22',
        'Jan 10 - Jan 17', 
        'Feb 14 - Feb 21',
        'Mar 20 - Mar 27',
        'Apr 5 - Apr 12',
        'May 1 - May 8'
    ];
    
    // Show tooltip with suggestions
    const tooltip = document.createElement('div');
    tooltip.className = 'date-suggestions';
    tooltip.innerHTML = `
        <div class="suggestion-header">Popular date ranges:</div>
        ${suggestions.map(date => `<div class="date-option" data-date="${date}">${date}</div>`).join('')}
    `;
    
    // Style the tooltip
    tooltip.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #dce1ef;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 100;
        padding: 0.5rem;
        margin-top: 4px;
    `;
    
    // Style the header
    const header = tooltip.querySelector('.suggestion-header');
    if (header) {
        header.style.cssText = `
            font-size: 0.8rem;
            font-weight: 600;
            color: #6b7686;
            margin-bottom: 0.5rem;
            padding: 0.2rem 0;
        `;
    }
    
    // Add to input parent
    input.parentElement.appendChild(tooltip);
    
    // Add click handlers for date options
    tooltip.querySelectorAll('.date-option').forEach(option => {
        option.style.cssText = `
            padding: 0.5rem;
            cursor: pointer;
            border-radius: 4px;
            transition: background-color 0.2s;
            font-size: 0.9rem;
            color: #222;
            font-weight: 500;
            border: 1px solid transparent;
        `;
        
        option.addEventListener('mouseenter', () => {
            option.style.backgroundColor = '#f8f9fa';
        });
        
        option.addEventListener('mouseleave', () => {
            option.style.backgroundColor = 'transparent';
        });
        
        option.addEventListener('click', () => {
            input.value = option.getAttribute('data-date');
            tooltip.remove();
            input.focus();
        });
    });
    
    // Remove tooltip when clicking outside
    const removeTooltip = (e) => {
        if (!input.parentElement.contains(e.target)) {
            tooltip.remove();
            document.removeEventListener('click', removeTooltip);
        }
    };
    
    setTimeout(() => {
        document.addEventListener('click', removeTooltip);
    }, 100);
}

// =================== BADGE UPDATE FUNCTIONS ===================
function updateNotificationBadge() {
    const badge = document.querySelector('#notificationTrigger .badge');
    const unreadCount = document.querySelectorAll('.notification-item.unread').length;
    
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
    
    // Update notification count in dropdown header
    const notificationCount = document.querySelector('#notificationMenu .notification-count');
    if (notificationCount) {
        notificationCount.textContent = unreadCount > 0 ? `${unreadCount} new` : 'No new notifications';
    }
}

function updateMessageBadge() {
    const badge = document.querySelector('#messageTrigger .badge');
    const unreadCount = document.querySelectorAll('.message-item.unread').length;
    
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
    
    // Update message count in dropdown header
    const messageCount = document.querySelector('#messageMenu .notification-count');
    if (messageCount) {
        messageCount.textContent = unreadCount > 0 ? `${unreadCount} new` : 'No new messages';
    }
}

// =================== UTILITY FUNCTIONS ===================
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =================== PERFORMANCE OPTIMIZATIONS ===================
// Optimize scroll events
window.addEventListener('scroll', throttle(() => {
    // Scroll-based animations and effects are handled here
}, 16)); // ~60fps

// =================== CARD INTERACTIONS ===================
document.addEventListener('DOMContentLoaded', () => {
    const destinationCards = document.querySelectorAll('.destination-card');
    
    destinationCards.forEach(card => {
        card.addEventListener('click', () => {
            const destination = card.querySelector('h3').textContent;
            const price = card.querySelector('.card-price').textContent;
            
            // Animate card selection
            gsap.to(card, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: "power2.inOut"
            });
            
            // Show selection feedback
            setTimeout(() => {
                alert(`Selected ${destination} - ${price}. In a real app, this would navigate to booking page.`);
            }, 200);
        });
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -8,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
});

// =================== LOADING ANIMATIONS ===================
window.addEventListener('load', () => {
    // Hide any loading screens and show content
    document.body.classList.add('loaded');
    
    // Trigger entrance animations
    gsap.to('.hero-content', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// =================== ERROR HANDLING ===================
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // In production, you might want to log this to an error tracking service
});

// =================== ACCESSIBILITY ENHANCEMENTS ===================
// Enhanced keyboard navigation
document.addEventListener('keydown', (e) => {
    // Add custom keyboard shortcuts if needed
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        document.getElementById('destination')?.focus();
    }
});

// =================== SMOOTH SCROLLING POLYFILL ===================
// For older browsers that don't support smooth scrolling
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScrollPolyfill = () => {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const targetOffset = target.offsetTop - 72;
                    window.scrollTo({
                        top: targetOffset,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };
    smoothScrollPolyfill();
}

// =================== CONSOLE BRANDING ===================
console.log(`
🌊 TidalTrips - Professional Travel Website
🚀 Built with GSAP, Vanilla JS, and modern web technologies
💼 Ready for high-value deployment and resale
⚡ Optimized for performance and user experience
`);

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeAnimations,
        initializeNavigation,
        initializeSearch,
        initializeModal,
        initializeRippleEffects,
        initializeParallax
    };
}
