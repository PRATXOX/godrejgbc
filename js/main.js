/**
 * Godrej DMIC Greater Noida — Main Interactive Script
 * Ready for VS Code Live Server & Static Hosting (Vercel / Netlify)
 */

// === OPTIONAL LEAD CONFIGURATION ===
// Leave empty for local testing (shows success toast + saves to localStorage).
// Add your 10-digit WhatsApp number (with 91 prefix, e.g., "919876543210") to open WhatsApp on submit.
const SITE_CONFIG = {
    whatsappNumber: "", // Example: "919876543210"
    webhookUrl: ""      // Example: "https://formspree.io/f/your-form-id"
};

document.addEventListener('DOMContentLoaded', function () {

    // --- 1. Current Year ---
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // --- 2. Theme Switcher (Dark Luxury Mode Default <-> Light Emerald Mode) ---
    const htmlEl = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('site-theme') || 'dark';
    applyTheme(savedTheme);

    function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('site-theme', theme);
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        const label = themeToggle.querySelector('span');
        if (theme === 'dark') {
            if (icon) icon.className = 'fas fa-sun';
            if (label) label.textContent = 'Light';
        } else {
            if (icon) icon.className = 'fas fa-moon';
            if (label) label.textContent = 'Dark';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const current = htmlEl.getAttribute('data-theme') || 'dark';
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // --- 3. Toast Helper ---
    function showToast(message) {
        const toast = document.getElementById('siteToast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 4500);
    }

    // --- 4. Mobile Menu ---
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.getElementById('main-nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function () {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', expanded ? 'false' : 'true');
            nav.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !nav.classList.contains('active'));
                icon.classList.toggle('fa-times', nav.classList.contains('active'));
            }
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function (e) {
                if (link.classList.contains('dropdown-toggle')) {
                    e.preventDefault();
                    const parentLi = link.closest('.nav-dropdown');
                    if (parentLi) {
                        const isOpen = parentLi.classList.contains('open');
                        document.querySelectorAll('.nav-dropdown.open').forEach(d => {
                            if (d !== parentLi) d.classList.remove('open');
                        });
                        parentLi.classList.toggle('open', !isOpen);
                    }
                    return;
                }
                nav.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
            });
        });

        document.addEventListener('click', function (e) {
            const isNav = nav.contains(e.target);
            const isBtn = menuBtn.contains(e.target);
            if (!isNav && !isBtn && nav.classList.contains('active')) {
                nav.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
            if (!e.target.closest('.nav-dropdown')) {
                document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
            }
        });
    }

    // --- 5. Mega Menu Slider ---
    document.querySelectorAll('[data-mega-slider]').forEach(function (slider) {
        const track = slider.querySelector('.ms-track');
        const slides = slider.querySelectorAll('.ms-slide');
        const tabs = slider.querySelectorAll('.ms-tab');
        const dots = slider.querySelectorAll('.ms-dot');
        const prev = slider.querySelector('.ms-prev');
        const next = slider.querySelector('.ms-next');
        let current = 0;

        if (!track || !slides.length) return;

        function setActive(i) {
            current = i;
            tabs.forEach((t, n) => {
                t.classList.toggle('active', n === i);
                t.setAttribute('aria-selected', n === i ? 'true' : 'false');
            });
            dots.forEach((d, n) => d.classList.toggle('active', n === i));
            if (prev) prev.disabled = i === 0;
            if (next) next.disabled = i === slides.length - 1;
        }

        function goTo(i) {
            i = Math.max(0, Math.min(slides.length - 1, i));
            track.scrollTo({
                left: slides[i].offsetLeft - track.offsetLeft,
                behavior: 'smooth'
            });
            setActive(i);
        }

        tabs.forEach((t, n) => t.addEventListener('click', function (e) {
            e.stopPropagation();
            goTo(n);
        }));
        if (prev) prev.addEventListener('click', function (e) { e.stopPropagation(); goTo(current - 1); });
        if (next) next.addEventListener('click', function (e) { e.stopPropagation(); goTo(current + 1); });
        setActive(0);
    });

    // --- 6. Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const header = document.querySelector('header');
                const headerHeight = header ? header.offsetHeight : 70;
                const pos = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });

    // --- 7. Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    function highlightActive() {
        const scrollY = window.pageYOffset + 140;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`nav a[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollY >= top && scrollY < top + height);
            }
        });
    }
    window.addEventListener('scroll', highlightActive, { passive: true });

    // --- 8. FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', function () {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => {
                i.classList.remove('active');
                const q = i.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
            });
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // --- 9. Enquiry Modal ---
    const modal = document.getElementById('queryModal');

    window.openForm = function (formType, configuration) {
        if (!modal) return;
        const title = document.getElementById('modalTitle');
        const formTypeField = document.getElementById('modalFormType');

        if (title && formTypeField) {
            switch (formType) {
                case 'brochure':
                    title.textContent = 'Download Brochure';
                    formTypeField.value = 'brochure_request';
                    break;
                case 'enquiry':
                    title.textContent = 'Enquire About ' + (configuration || 'Godrej DMIC');
                    formTypeField.value = 'configuration_enquiry';
                    break;
                case 'callback':
                    title.textContent = 'Request Callback';
                    formTypeField.value = 'callback_request';
                    break;
                default:
                    title.textContent = 'Request Information';
                    formTypeField.value = 'general_contact';
            }
        }
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeForm = function () {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        const qForm = document.getElementById('queryForm');
        if (qForm) qForm.reset();
    };

    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === this) window.closeForm();
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') window.closeForm();
    });

    // --- 10. Working Client-Side Form Handler (Replaces broken /mail.php) ---
    function handleLeadForm(form) {
        if (!form) return;
        form.addEventListener('submit', async function (e) {
            e.preventDefault();
            const formData = new FormData(form);
            const payload = {
                name: (formData.get('name') || '').trim(),
                email: (formData.get('email') || '').trim(),
                phone: (formData.get('phone') || formData.get('mobile') || '').trim(),
                message: (formData.get('message') || '').trim(),
                type: formData.get('form_type') || form.id,
                submittedAt: new Date().toISOString()
            };

            // Store lead locally for easy testing
            const leads = JSON.parse(localStorage.getItem('godrej_dmic_leads') || '[]');
            leads.push(payload);
            localStorage.setItem('godrej_dmic_leads', JSON.stringify(leads));

            // Optional Webhook (e.g., Formspree / custom backend)
            if (SITE_CONFIG.webhookUrl) {
                try {
                    await fetch(SITE_CONFIG.webhookUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                } catch (err) {
                    console.warn('Webhook delivery skipped:', err);
                }
            }

            // Optional WhatsApp Redirect
            if (SITE_CONFIG.whatsappNumber) {
                const text = encodeURIComponent(
                    `Hi, I am ${payload.name} (${payload.phone || payload.email}). Interested in Godrej DMIC Greater Noida.`
                );
                window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`, '_blank');
            }

            showToast(`Thank you, ${payload.name || 'there'}! Your enquiry has been received.`);
            form.reset();
            if (form.id === 'queryForm') {
                window.closeForm();
            }
        });
    }

    handleLeadForm(document.getElementById('contactForm'));
    handleLeadForm(document.getElementById('queryForm'));
});
