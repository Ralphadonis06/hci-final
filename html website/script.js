// ========================================
// Academic Planner - Main JavaScript
// ========================================

// Mobile Menu Toggle
function toggleMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 10, 26, 0.95)';
    } else {
        navbar.style.background = 'rgba(15, 10, 26, 0.85)';
    }
});

// Stats Counter Animation
const statNumbers = document.querySelectorAll('.stat-num');
const statsSection = document.querySelector('.stats-bar');
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateStat = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateStat);
            } else {
                stat.textContent = target.toLocaleString();
            }
        };
        
        updateStat();
    });
}

// Intersection Observer for Stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active Navigation Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Contact Form Handler
function handleSubmit(e) {
    e.preventDefault();
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
    
    e.target.reset();
}

// Download Button Toast
function showDownloadToast(e) {
    e.preventDefault();
    const toast = document.getElementById('downloadToast');
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// DEVELOPER PROFILE DATA & FUNCTIONS
// ========================================

const developers = {
    ralph: {
        name: "Ralph Laurence S. Adonis",
        role: "Project Lead",
        avatar: "images/profile-ralph.jpg",
        about: "Passionate about creating tools that help students succeed academically. Leading the development and vision of Academic Planner with expertise in project management and system architecture.",
        subjects: ["Human Computer Interaction 1", "Computer Programming 2", "Discrete Structures"],
        schedule: [
            { 
                code: "ITE 399", 
                subject: "Human Computer Interaction 1", 
                times: ["04:30 PM - 05:30 PM", "04:30 PM - 06:00 PM", "04:30 PM - 05:30 PM", "04:30 PM - 06:00 PM"], 
                days: ["Mon", "Tue", "Wed", "Thu"], 
                rooms: ["PTC-302", "ITS-200", "FLEX Learning", "FLEX Learning"] 
            },
            { 
                code: "ITE 186", 
                subject: "Computer Programming 2", 
                times: ["03:00 PM - 04:30 PM", "03:30 PM - 04:30 PM", "03:00 PM - 04:30 PM", "03:30 PM - 04:30 PM"], 
                days: ["Mon", "Tue", "Wed", "Thu"], 
                rooms: ["ITS-200", "PTC-403", "FLEX Learning", "FLEX Learning"] 
            },
            { 
                code: "ITE 048", 
                subject: "Discrete Structures", 
                times: ["10:30 AM - 12:00 PM", "10:30 AM - 12:00 PM"], 
                days: ["Tue", "Thu"], 
                rooms: ["PTC-404", "FLEX Learning"] 
            }
        ],
        hobbies: [
            { icon: "📺", name: "Watching" },
            { icon: "📖", name: "Reading" },
            { icon: "🎧", name: "Music" }
        ]
    },
    darren: {
        name: "Darren Matthew R. Urbano",
        role: "Developer",
        avatar: "images/profile-darren.jpg",
        about: "Full-stack developer focused on creating seamless user experiences. Specializes in frontend development and database management.",
        subjects: ["Web Development", "Database Management", "Software Engineering"],
        schedule: [
            { 
                code: "ITE 101", 
                subject: "Web Development", 
                times: ["09:00 AM - 11:00 AM", "09:00 AM - 11:00 AM"], 
                days: ["Mon", "Wed"], 
                rooms: ["Lab 1", "Lab 2"] 
            },
            { 
                code: "ITE 102", 
                subject: "Database Management", 
                times: ["01:00 PM - 03:00 PM", "01:00 PM - 03:00 PM"], 
                days: ["Tue", "Thu"], 
                rooms: ["Lab 3", "Lab 4"] 
            },
            { 
                code: "ITE 103", 
                subject: "Software Engineering", 
                times: ["10:00 AM - 12:00 PM"], 
                days: ["Fri"], 
                rooms: ["Room 301"] 
            }
        ],
        hobbies: [
            { icon: "💻", name: "Coding" },
            { icon: "🎮", name: "Gaming" },
            { icon: "🎵", name: "Music" }
        ]
    },
    john: {
        name: "John Michael M. Bautista",
        role: "Developer",
        avatar: "images/profile-john.jpg",
        about: "Backend developer with a passion for clean code and efficient algorithms. Ensures the system runs smoothly and securely.",
        subjects: ["Data Structures", "Algorithms", "System Design"],
        schedule: [
            { 
                code: "CS 201", 
                subject: "Data Structures", 
                times: ["01:00 PM - 03:00 PM", "01:00 PM - 03:00 PM"], 
                days: ["Tue", "Thu"], 
                rooms: ["Room 301", "Room 302"] 
            },
            { 
                code: "CS 202", 
                subject: "Algorithms", 
                times: ["09:00 AM - 11:00 AM", "09:00 AM - 11:00 AM"], 
                days: ["Mon", "Wed"], 
                rooms: ["Room 201", "Room 202"] 
            },
            { 
                code: "CS 203", 
                subject: "System Design", 
                times: ["02:00 PM - 04:00 PM"], 
                days: ["Fri"], 
                rooms: ["Lab 5"] 
            }
        ],
        hobbies: [
            { icon: "🏀", name: "Sports" },
            { icon: "📚", name: "Reading" },
            { icon: "🎬", name: "Movies" }
        ]
    },
    liezel: {
        name: "Liezel Jeraine I. Agosto",
        role: "Designer",
        avatar: "images/profile-liezel.jpg",
        about: "Creative designer focused on user experience and visual aesthetics. Creates intuitive interfaces that students love to use.",
        subjects: ["UI/UX Design", "Graphic Design", "Digital Arts"],
        schedule: [
            { 
                code: "ART 105", 
                subject: "UI/UX Design", 
                times: ["10:00 AM - 12:00 PM", "10:00 AM - 12:00 PM"], 
                days: ["Mon", "Thu"], 
                rooms: ["Design Lab", "Design Lab"] 
            },
            { 
                code: "ART 106", 
                subject: "Graphic Design", 
                times: ["02:00 PM - 04:00 PM", "02:00 PM - 04:00 PM"], 
                days: ["Tue", "Fri"], 
                rooms: ["Art Room 1", "Art Room 2"] 
            },
            { 
                code: "ART 107", 
                subject: "Digital Arts", 
                times: ["09:00 AM - 11:00 AM"], 
                days: ["Wed"], 
                rooms: ["Media Lab"] 
            }
        ],
        hobbies: [
            { icon: "🎨", name: "Art" },
            { icon: "📸", name: "Photography" },
            { icon: "✈️", name: "Travel" }
        ]
    },
    tricia: {
        name: "Tricia Mae S. Leano",
        role: "Researcher",
        avatar: "images/profile-tricia.jpg",
        about: "Research specialist ensuring the platform meets real student needs. Gathers insights and feedback to improve the system.",
        subjects: ["Research Methods", "Statistics", "Academic Writing"],
        schedule: [
            { 
                code: "RES 101", 
                subject: "Research Methods", 
                times: ["02:00 PM - 04:00 PM", "02:00 PM - 04:00 PM"], 
                days: ["Wed", "Fri"], 
                rooms: ["Room 202", "Room 203"] 
            },
            { 
                code: "RES 102", 
                subject: "Statistics", 
                times: ["10:00 AM - 12:00 PM", "10:00 AM - 12:00 PM"], 
                days: ["Mon", "Thu"], 
                rooms: ["Math Lab", "Math Lab"] 
            },
            { 
                code: "RES 103", 
                subject: "Academic Writing", 
                times: ["01:00 PM - 03:00 PM"], 
                days: ["Tue"], 
                rooms: ["Room 101"] 
            }
        ],
        hobbies: [
            { icon: "🔬", name: "Research" },
            { icon: "📝", name: "Writing" },
            { icon: "🌱", name: "Nature" }
        ]
    }
};

// Open Profile Modal
function openProfile(devId) {
    const dev = developers[devId];
    if (!dev) return;
    
    // Populate basic info
    document.getElementById('modalName').textContent = dev.name;
    document.getElementById('modalRole').textContent = dev.role;
    
    const avatarImg = document.getElementById('modalAvatar');
    avatarImg.src = dev.avatar;
    avatarImg.alt = dev.name;
    
    // Handle avatar error (fallback to initials)
    avatarImg.onerror = function() {
        this.style.display = 'none';
        const fallback = document.createElement('div');
        fallback.className = 'profile-avatar-fallback';
        fallback.textContent = dev.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        fallback.style.cssText = `
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 36px;
            font-weight: 700;
            color: white;
            border: 4px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 0 30px rgba(99, 102, 241, 0.5);
        `;
        this.parentNode.appendChild(fallback);
    };
    
    // Reset avatar display
    avatarImg.style.display = 'block';
    const existingFallback = avatarImg.parentNode.querySelector('.profile-avatar-fallback');
    if (existingFallback) existingFallback.remove();
    
    document.getElementById('modalAbout').textContent = dev.about;
    
    // Populate subjects
    const subjectsList = document.getElementById('modalSubjects');
    subjectsList.innerHTML = dev.subjects.map((subj, i) => `
        <li class="subject-item">
            <span class="subject-num">${i + 1}.</span>
            <span>${subj}</span>
        </li>
    `).join('');
    
    // Populate schedule
    const scheduleBody = document.getElementById('modalSchedule');
    scheduleBody.innerHTML = dev.schedule.map(item => `
        <tr>
            <td class="code-cell">${item.code}</td>
            <td>${item.subject}</td>
            <td class="time-cell">
                ${item.times.map(t => `<span>${t}</span>`).join('')}
            </td>
            <td>
                ${item.days.map(d => `${d}<br>`).join('')}
            </td>
            <td>
                ${item.rooms.map(r => `${r}<br>`).join('')}
            </td>
        </tr>
    `).join('');
    
    // Populate hobbies
    const hobbiesContainer = document.getElementById('modalHobbies');
    hobbiesContainer.innerHTML = dev.hobbies.map(h => `
        <div class="hobby-tag" onclick="animateHobby(this)">
            <span class="hobby-icon">${h.icon}</span>
            <span class="hobby-name">${h.name}</span>
        </div>
    `).join('');
    
    // Show modal
    const modal = document.getElementById('profileModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Animate entrance
    const card = modal.querySelector('.profile-card');
    card.style.animation = 'none';
    setTimeout(() => {
        card.style.animation = 'modalSlideUp 0.4s ease';
    }, 10);
}

// Close Profile Modal
function closeProfileModal(e) {
    // Close if clicking overlay or close button
    if (e && e.target !== e.currentTarget && !e.target.closest('.profile-close')) return;
    
    const modal = document.getElementById('profileModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Animate Hobby Card
function animateHobby(element) {
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
        element.style.transform = '';
    }, 150);
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(99, 102, 241, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.marginLeft = -size/2 + 'px';
    ripple.style.marginTop = -size/2 + 'px';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple animation keyframes dynamically
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProfileModal();
});

// Close on overlay click
document.getElementById('profileModal').addEventListener('click', function(e) {
    if (e.target === this) closeProfileModal(e);
});

// ========================================
// ADDITIONAL INTERACTIONS
// ========================================

// Feature Box Hover Effects
document.querySelectorAll('.feature-box').forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    box.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Team Card Hover Effects
document.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// About Card Hover Effects
document.querySelectorAll('.about-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px)';
        this.style.borderColor = 'rgba(99, 102, 241, 0.4)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
        this.style.borderColor = '';
    });
});

// Process Step Hover Effects
document.querySelectorAll('.process-step').forEach(step => {
    step.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.step-icon-wrap');
        icon.style.transform = 'scale(1.1)';
        icon.style.boxShadow = '0 0 60px rgba(99, 102, 241, 0.5)';
    });
    
    step.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.step-icon-wrap');
        icon.style.transform = '';
        icon.style.boxShadow = '';
    });
});

// Subject Item Hover Effects (added dynamically)
document.addEventListener('mouseover', function(e) {
    if (e.target.closest('.subject-item')) {
        const item = e.target.closest('.subject-item');
        item.style.background = 'rgba(99, 102, 241, 0.1)';
        item.style.transform = 'translateX(8px)';
        item.style.borderLeftWidth = '5px';
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.closest('.subject-item')) {
        const item = e.target.closest('.subject-item');
        item.style.background = '';
        item.style.transform = '';
        item.style.borderLeftWidth = '';
    }
});

// Schedule Table Row Hover Effects (added dynamically)
document.addEventListener('mouseover', function(e) {
    if (e.target.closest('.schedule-table-detailed tr')) {
        const row = e.target.closest('.schedule-table-detailed tr');
        row.style.background = 'rgba(99, 102, 241, 0.08)';
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.closest('.schedule-table-detailed tr')) {
        const row = e.target.closest('.schedule-table-detailed tr');
        row.style.background = '';
    }
});

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll('.feature-box, .process-step, .about-card, .team-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// ========================================
// PARALLAX EFFECT FOR HERO ORBS
// ========================================

document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (window.innerWidth / 2 - e.clientX) / speed;
        const yOffset = (window.innerHeight / 2 - e.clientY) / speed;
        
        orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// ========================================
// BUTTON CLICK FEEDBACK
// ========================================

document.querySelectorAll('.btn-main, .btn-outline, .nav-cta').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: btnRipple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add button ripple animation
const btnRippleStyle = document.createElement('style');
btnRippleStyle.textContent = `
    @keyframes btnRipple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(btnRippleStyle);

// ========================================
// CONSOLE EASTER EGG
// ========================================

console.log('%c Academic Planner ', 'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 10px;');
console.log('%c Developed with ❤️ by the Academic Planner Team ', 'color: #818cf8; font-size: 14px;');
console.log('%c "Helping students achieve academic excellence" ', 'color: #a5b4fc; font-size: 12px; font-style: italic;');

// ========================================
// EXPORT FUNCTIONS FOR GLOBAL ACCESS
// ========================================

window.toggleMenu = toggleMenu;
window.openProfile = openProfile;
window.closeProfileModal = closeProfileModal;
window.handleSubmit = handleSubmit;
window.animateHobby = animateHobby;
window.showDownloadToast = showDownloadToast;