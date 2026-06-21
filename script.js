document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Initialize GitHub Contribution Matrix
    // ==========================================================================
    const initGithubGrid = () => {
        const grid = document.getElementById('github-grid');
        if (!grid) return;
        
        // Create 48 cells (12 weeks * 4 rows to fit the widget cleanly)
        const cellCount = 48;
        
        // Define levels of activity (empty, low, medium, high, ultra)
        const colors = [
            'rgba(255,255,255,0.03)', // 0 contributions
            '#0e4429',                 // Low
            '#006d32',                 // Medium
            '#26a641',                 // High
            '#39d353'                  // Ultra
        ];
        
        for (let i = 0; i < cellCount; i++) {
            const cell = document.createElement('div');
            cell.className = 'github-cell';
            
            // Randomly select a contribution weight, favoring lower activity for realism
            let weight = 0;
            const rand = Math.random();
            if (rand > 0.85) weight = 4; // Ultra
            else if (rand > 0.65) weight = 3; // High
            else if (rand > 0.45) weight = 2; // Medium
            else if (rand > 0.2) weight = 1; // Low
            
            cell.style.backgroundColor = colors[weight];
            
            // Add custom tooltip on hover
            const date = new Date();
            date.setDate(date.getDate() - (cellCount - i));
            const dateString = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            cell.setAttribute('title', `${weight === 0 ? 'No' : weight * 2 + Math.floor(Math.random()*2)} contributions on ${dateString}`);
            
            grid.appendChild(cell);
        }
    };

    // ==========================================================================
    // 2. LeetCode Circular Progress & Stats Animation
    // ==========================================================================
    const animateLeetCode = () => {
        const solvedCountEl = document.getElementById('solved-count');
        const progressCircle = document.querySelector('.progress-ring__circle');
        
        if (!solvedCountEl || !progressCircle) return;
        
        const targetSolved = parseInt(solvedCountEl.textContent, 10) || 354;
        const totalProblems = 650; // Mock target for B.Tech students
        
        // SVG circle dimensions: r = 32
        const radius = progressCircle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        
        // Setup initial circle dasharray and offset
        progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
        progressCircle.style.strokeDashoffset = circumference;
        
        // Calculate target offset (e.g. 354 / 650 solved)
        const solvedPercentage = targetSolved / totalProblems;
        const offset = circumference - (solvedPercentage * circumference);
        
        // Trigger animation after brief delay
        setTimeout(() => {
            progressCircle.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.25, 0.8, 0.25, 1)';
            progressCircle.style.strokeDashoffset = offset;
            
            // Count up text
            let current = 0;
            const duration = 2000; // 2 seconds
            const stepTime = Math.abs(Math.floor(duration / targetSolved));
            
            const timer = setInterval(() => {
                current += 2; // Speed up count by stepping in twos
                if (current >= targetSolved) {
                    solvedCountEl.textContent = targetSolved;
                    clearInterval(timer);
                } else {
                    solvedCountEl.textContent = current;
                }
            }, stepTime * 2);
            
        }, 300);
    };

    // ==========================================================================
    // 3. Click-to-Copy for Contacts
    // ==========================================================================
    const initCopyToClipboard = () => {
        const copyableItems = document.querySelectorAll('.copyable');
        
        copyableItems.forEach(item => {
            item.addEventListener('click', (e) => {
                // Prevent navigation if clicking on link details directly
                if (e.target.tagName === 'A') return;
                
                const textToCopy = item.getAttribute('data-copy');
                if (!textToCopy) return;
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // Visual feedback
                    item.classList.add('copied');
                    const tooltipIcon = item.querySelector('.copy-tooltip i');
                    if (tooltipIcon) {
                        tooltipIcon.className = 'fas fa-check';
                    }
                    
                    // Reset feedback after 2 seconds
                    setTimeout(() => {
                        item.classList.remove('copied');
                        if (tooltipIcon) {
                            tooltipIcon.className = 'far fa-copy';
                        }
                    }, 2000);
                }).catch(err => {
                    console.error('Clipboard copy failed: ', err);
                });
            });
        });
    };

    // ==========================================================================
    // 4. Scroll Management (Active Links & Back-To-Top)
    // ==========================================================================
    const initScrollControls = () => {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section');
        const backToTopBtn = document.getElementById('back-to-top');
        
        // Scroll event listener
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 100; // Offset for navbar height
            
            // Toggle Back to Top button
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
            
            // Highlight current active nav link
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        });
        
        // Back to top button action
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    };

    // ==========================================================================
    // Kickoff all functionalities
    // ==========================================================================
    initGithubGrid();
    animateLeetCode();
    initCopyToClipboard();
    initScrollControls();
});
