// Product Page JavaScript - Simple vanilla JS

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    var mobileMenuBtn = document.getElementById('mobileMenuBtn');
    var navMenu = document.getElementById('navMenu');
    var body = document.body;
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            body.classList.toggle('menu-open');
            
            // Change icon
            var icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        var navLinks = navMenu.querySelectorAll('a');
        for (var i = 0; i < navLinks.length; i++) {
            navLinks[i].addEventListener('click', function() {
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
                var icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        }
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            var isClickInsideMenu = navMenu.contains(event.target);
            var isClickOnButton = mobileMenuBtn.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnButton && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
                var icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
                var icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // FAQ Accordion functionality
    var faqQuestions = document.querySelectorAll('.faq-question');
    
    for (var i = 0; i < faqQuestions.length; i++) {
        faqQuestions[i].addEventListener('click', function() {
            var faqItem = this.parentElement;
            var isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            var allFaqItems = document.querySelectorAll('.faq-item');
            for (var j = 0; j < allFaqItems.length; j++) {
                allFaqItems[j].classList.remove('active');
            }
            
            // Open clicked FAQ if it wasn't already active
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    }
    
    // Smooth scroll for anchor links
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    for (var i = 0; i < anchorLinks.length; i++) {
        anchorLinks[i].addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            
            // Don't prevent default for get-started which might not have a target
            if (href === '#get-started') {
                return;
            }
            
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var headerHeight = document.querySelector('header').offsetHeight;
                var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    body.classList.remove('menu-open');
                    if (mobileMenuBtn) {
                        var icon = mobileMenuBtn.querySelector('i');
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            }
        });
    }
    
    // Add fade-in animation on scroll
    var animateOnScroll = function() {
        var elements = document.querySelectorAll('.step-card, .feature-box, .pricing-card, .trust-card');
        
        for (var i = 0; i < elements.length; i++) {
            var element = elements[i];
            var elementTop = element.getBoundingClientRect().top;
            var windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        }
    };
    
    // Set initial state for animation elements
    var animElements = document.querySelectorAll('.step-card, .feature-box, .pricing-card, .trust-card');
    for (var i = 0; i < animElements.length; i++) {
        animElements[i].style.opacity = '0';
        animElements[i].style.transform = 'translateY(30px)';
        animElements[i].style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    }
    
    // Run animation check on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Run once on load
    animateOnScroll();
    
    // Highlight pricing card on scroll
    var pricingSection = document.querySelector('.pricing-section');
    if (pricingSection) {
        var highlightPricing = function() {
            var sectionTop = pricingSection.getBoundingClientRect().top;
            var windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight / 2) {
                var highlightedCard = document.querySelector('.pricing-card.highlighted');
                if (highlightedCard) {
                    highlightedCard.style.transform = 'scale(1.05)';
                }
            }
        };
        
        window.addEventListener('scroll', highlightPricing);
    }
});