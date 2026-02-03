import { jobs } from './mockData.js';

document.addEventListener('DOMContentLoaded', () => {
    // Navigation State
    const navLinks = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.view');
    const jobListContainer = document.getElementById('job-list');

    // Auth Modals
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const closeButtons = document.querySelectorAll('.close');

    // Navigation Logic
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const targetId = link.getAttribute('data-target');

            // Update Active Link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Show Active Section
            sections.forEach(section => {
                section.classList.remove('active-view');
                if (section.id === targetId) {
                    section.classList.add('active-view');
                }
            });
            window.scrollTo(0, 0);
        });
    });

    // Populate Jobs
    function renderJobs() {
        jobListContainer.innerHTML = jobs.map(job => `
            <div class="card glass">
                <h3 style="color: var(--neon-cyan)">${job.title}</h3>
                <h4 style="color: var(--text-secondary); margin: 0.5rem 0">${job.company}</h4>
                <p style="font-size: 0.9rem; margin-bottom: 1rem">${job.location}</p>
                <div style="margin-top: 1rem">
                    <span style="background: rgba(188, 19, 254, 0.2); padding: 0.3rem 0.8rem; border-radius: 12px; font-size: 0.8rem; border: 1px solid var(--neon-purple)">${job.category}</span>
                </div>
                <button class="btn outline-btn" style="margin-top: 1.5rem; width: 100%">Apply Now</button>
            </div>
        `).join('');
    }

    // Modal Logic
    loginBtn.addEventListener('click', () => loginModal.style.display = 'flex');
    signupBtn.addEventListener('click', () => signupModal.style.display = 'flex');

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            signupModal.style.display = 'none';
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target === loginModal) loginModal.style.display = 'none';
        if (e.target === signupModal) signupModal.style.display = 'none';
    });

    // Hero Button Logic
    document.getElementById('explore-jobs-btn').addEventListener('click', () => {
        document.querySelector('[data-target="jobs"]').click();
    });

    // Initial Render
    renderJobs();
});
