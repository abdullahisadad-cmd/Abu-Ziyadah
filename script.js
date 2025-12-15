 // Background color transition effect
        const colors = [
            '#f8f9fa', // Light gray
            '#e9ecef', // Lighter gray
            '#dde5b6', // Light green
            '#a2d2ff', // Light blue
            '#ffc8dd', // Light pink
            '#bde0fe', // Light blue 2
            '#ffafcc', // Light pink 2
            '#cdb4db'  // Light purple
        ];
        
        let currentColorIndex = 0;
        const colorOverlay = document.querySelector('.color-overlay');
        
        function changeBackgroundColor() {
            currentColorIndex = (currentColorIndex + 1) % colors.length;
            colorOverlay.style.backgroundColor = colors[currentColorIndex];
            
            // Also change body background color slightly for a layered effect
            document.body.style.backgroundColor = darkenColor(colors[currentColorIndex], 0.05);
        }
        
        // Helper function to darken a color
        function darkenColor(color, percent) {
            // Simplified darkening for hex colors
            const num = parseInt(color.replace("#", ""), 16);
            const amt = Math.round(2.55 * percent * 100);
            const R = (num >> 16) - amt;
            const G = (num >> 8 & 0x00FF) - amt;
            const B = (num & 0x0000FF) - amt;
            
            return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
                (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
                (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
        }
        
        // Initial call to set first color
        changeBackgroundColor();
        
        // Change color every 5 seconds
        setInterval(changeBackgroundColor, 5000);
        
        // Mobile menu functionality
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mainMenu = document.getElementById('mainMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mainMenu.classList.toggle('mobile-menu-open');
            mobileMenuBtn.innerHTML = mainMenu.classList.contains('mobile-menu-open') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking on a link
        const menuLinks = document.querySelectorAll('nav a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainMenu.classList.remove('mobile-menu-open');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Set current year in footer
        document.getElementById('currentYear').textContent = new Date().getFullYear();
        
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });