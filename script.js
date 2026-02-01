// script.js
        // GSAP Animations
        gsap.registerPlugin(ScrollTrigger);

        // Splash Screen
        window.addEventListener('load', () => {
            gsap.to('#splash', {
                opacity: 0,
                duration: 1,
                delay: 1.5,
                onComplete: () => {
                    document.getElementById('splash').style.display = 'none';
                }
            });
        });

        // Hero Animation
        gsap.from('.hero h1', {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 2
        });

        gsap.from('.hero p', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 2.3
        });

        gsap.from('.hero .btn-primary', {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            delay: 2.6
        });

        // Section Animations
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section.querySelectorAll('.section-title'), {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%'
                },
                opacity: 0,
                y: 30,
                duration: 0.8
            });
        });

        // About Section
        gsap.from('.about-text', {
            scrollTrigger: {
                trigger: '#about',
                start: 'top 70%'
            },
            opacity: 0,
            x: -50,
            duration: 1
        });

        gsap.from('.about-images img', {
            scrollTrigger: {
                trigger: '#about',
                start: 'top 70%'
            },
            opacity: 0,
            scale: 0.8,
            stagger: 0.2,
            duration: 0.8
        });

        // Gallery Items
        gsap.from('.gallery-item', {
            scrollTrigger: {
                trigger: '#gallery',
                start: 'top 70%'
            },
            opacity: 0,
            y: 30,
            stagger: 0.15,
            duration: 0.8
        });

        // Package Cards
        gsap.from('.package-card', {
            scrollTrigger: {
                trigger: '#packages',
                start: 'top 70%'
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 0.8
        });

        // Testimonials
        gsap.from('.testimonial-card', {
            scrollTrigger: {
                trigger: '#testimonials',
                start: 'top 70%'
            },
            opacity: 0,
            x: (index) => index % 2 === 0 ? -50 : 50,
            stagger: 0.3,
            duration: 1
        });

        // Booking Section (WhatsApp UI)
        gsap.from('.whatsapp-booking', {
            scrollTrigger: {
                trigger: '#booking',
                start: 'top 70%'
            },
            opacity: 0,
            y: 30,
            duration: 1
        });

        // Dark Mode Toggle
        function toggleDarkMode() {
            const html = document.documentElement;
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            const icon = document.querySelector('.dark-mode-toggle i');
            icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }

        // Load saved theme + render gallery
        window.addEventListener('load', () => {
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
            const icon = document.querySelector('.dark-mode-toggle i');
            icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

            // بدء: تحميل تبويب الحديقة الخارجية
            renderGallery(currentTab);
        });

        // Gallery data: ضع أي صور جديدة هنا لاحقاً
        const galleryData = {
            outdoor: [
                '494150442_1260201146114317_8896105148454793424_n.jpg',
                '494057768_1260201109447654_4000351553846034357_n.jpg',
                '493886558_1260201086114323_6247380265188641635_n.jpg',
                '493913633_1260200849447680_7757065701615076580_n.jpg',
                '493745721_1260201089447656_7335438933402128193_n.jpg',
                '493913633_1260200849447680_7757065701615076580_n.jpg',
                '456670280_1043133197821114_9190448315174790035_n.jpg'
            ],
            indoor: [
                '493913633_1260200849447680_7757065701615076580_n.jpg',
                '456670280_1043133197821114_9190448315174790035_n.jpg',
                '493913633_1260200849447680_7757065701615076580_n.jpg'
            ]
        };

        let currentTab = 'outdoor';

        function renderGallery(tab) {
            const grid = document.getElementById('galleryGrid');
            grid.innerHTML = '';

            galleryData[tab].forEach(src => {
                const item = document.createElement('div');
                item.className = 'gallery-item';
                item.dataset.cat = tab;

                const img = document.createElement('img');
                img.src = src;
                img.alt = tab === 'outdoor' ? 'صور الحديقة الخارجية' : 'صور الاستوديو الداخلي';
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.objectFit = 'cover';

                item.appendChild(img);
                item.addEventListener('click', () => openLightbox(item));
                grid.appendChild(item);
            });

            // دخول سلس للعناصر
            gsap.from('#galleryGrid .gallery-item', {
                opacity: 0,
                y: 20,
                stagger: 0.08,
                duration: 0.6,
                ease: 'power2.out'
            });
        }

        function switchTab(tab, btn) {
            if (currentTab === tab) return;
            currentTab = tab;

            // تحديث زر نشط
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');

            // تبديل المحتوى مع حركة لطيفة
            gsap.to('#galleryGrid .gallery-item', {
                opacity: 0,
                scale: 0.92,
                duration: 0.25,
                stagger: 0.05,
                onComplete: () => renderGallery(tab)
            });
        }

        // Lightbox: عرض الصورة الفعلية
        function openLightbox(element) {
            const lightbox = document.getElementById('lightbox');
            const imgEl = element.querySelector('img');
            const lightboxImg = document.getElementById('lightboxImg');

            lightboxImg.src = imgEl.src;

            // إظهار وتحريك إلى شفافية كاملة بشكل مضمون
            lightbox.style.display = 'flex';
            gsap.set('#lightbox', { opacity: 0 }); // إعادة ضبط قبل التحريك
            gsap.to('#lightbox', { opacity: 1, duration: 0.25, ease: 'power2.out' });
        }

        function closeLightbox() {
            const lightbox = document.getElementById('lightbox');
            gsap.to('#lightbox', {
                opacity: 0,
                duration: 0.25,
                ease: 'power2.out',
                onComplete: () => {
                    lightbox.style.display = 'none';
                    gsap.set('#lightbox', { clearProps: 'opacity' }); // تنظيف الـ inline style لمنع التعليق
                }
            });
        }

        // إغلاق بالـ Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLightbox();
        });

        // Booking Form Submission
        function submitBooking(event) {
            event.preventDefault();
            
            const successMsg = document.getElementById('successMsg');
            successMsg.style.display = 'block';
            
            gsap.from('#successMsg', {
                opacity: 0,
                y: -20,
                duration: 0.5
            });
            
            // Reset form after 3 seconds
            setTimeout(() => {
                event.target.reset();
                gsap.to('#successMsg', {
                    opacity: 0,
                    duration: 0.3,
                    onComplete: () => {
                        successMsg.style.display = 'none';
                        gsap.set('#successMsg', { opacity: 1 });
                    }
                });
            }, 3000);
        }

        // Smooth Scroll for Navigation Links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Social Sidebar Animation on Scroll
        gsap.from('.social-sidebar a', {
            scrollTrigger: {
                trigger: 'body',
                start: 'top top'
            },
            opacity: 0,
            x: -30,
            stagger: 0.1,
            duration: 0.8,
            delay: 2.5
        });

        // Parallax Effect for Hero
        gsap.to('.hero', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            },
            opacity: 0.3,
            scale: 1.1
        });

        // Package Cards Hover Effect Enhancement
        document.querySelectorAll('.package-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                gsap.to(this, {
                    rotationY: 5,
                    rotationX: 5,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            
            card.addEventListener('mouseleave', function() {
                gsap.to(this, {
                    rotationY: 0,
                    rotationX: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });

        // Testimonials Scroll Animation
        const testimonialsContainer = document.querySelector('.testimonials-container');
        let isDown = false;
        let startX;
        let scrollLeft;

        testimonialsContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - testimonialsContainer.offsetLeft;
            scrollLeft = testimonialsContainer.scrollLeft;
        });

        testimonialsContainer.addEventListener('mouseleave', () => {
            isDown = false;
        });

        testimonialsContainer.addEventListener('mouseup', () => {
            isDown = false;
        });

        testimonialsContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - testimonialsContainer.offsetLeft;
            const walk = (x - startX) * 2;
            testimonialsContainer.scrollLeft = scrollLeft - walk;
        });

        // Add entrance animation for form inputs
        gsap.from('.form-group', {
            scrollTrigger: {
                trigger: '#booking',
                start: 'top 70%'
            },
            opacity: 0,
            y: 20,
            stagger: 0.1,
            duration: 0.6
        });

        // Mobile Menu Toggle (for future enhancement)
        const menuToggle = document.createElement('button');
        menuToggle.className = 'mobile-menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        menuToggle.style.display = 'none';
        
        if (window.innerWidth <= 768) {
            menuToggle.style.display = 'block';
        }

        window.addEventListener('resize', () => {
            if (window.innerWidth <= 768) {
                menuToggle.style.display = 'block';
            } else {
                menuToggle.style.display = 'none';
            }
        });
        
        // Guidelines animations
        gsap.from('#guidelines .chip', {
            scrollTrigger: { trigger: '#guidelines', start: 'top 70%' },
            opacity: 0,
            x: 30,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power2.out'
        });
        gsap.from('#guidelines .guideline-card', {
            scrollTrigger: { trigger: '#guidelines', start: 'top 70%' },
            opacity: 0,
            y: 28,
            stagger: 0.12,
            duration: 0.7,
            ease: 'power2.out'
        });

        // Subtle tilt on guideline cards
        document.querySelectorAll('.guideline-card').forEach(card => {
            let rect;
            card.addEventListener('mouseenter', () => rect = card.getBoundingClientRect());
            card.addEventListener('mousemove', (e) => {
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(card, { rotationY: x / 50, rotationX: -y / 60, duration: 0.2, ease: 'power2.out' });
            });
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.25, ease: 'power2.out' });
            });
        });
        
        // Location animations
        gsap.from('#location .map-card', {
            scrollTrigger: { trigger: '#location', start: 'top 75%' },
            opacity: 0, y: 30, duration: 0.7, ease: 'power2.out'
        });
        gsap.from('#location .address-card', {
            scrollTrigger: { trigger: '#location', start: 'top 75%' },
            opacity: 0, x: -30, duration: 0.7, ease: 'power2.out', delay: 0.1
        });

        // WhatsApp Booking
        const WHATSAPP_NUMBER = '201092732678'; // استبدلي هذا برقم الواتساب الفعلي بصيغة دولية

        // تفعيل اختيار الباقة
        document.querySelectorAll('#packageList .option-card').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#packageList .option-card').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            });
        });

        // بناء وإرسال رسالة واتساب
        function sendWhatsAppBooking(e) {
            e.preventDefault();
            const name = document.getElementById('bkName').value.trim();
            const phone = document.getElementById('bkPhone').value.trim();
            const type = document.getElementById('bkType').value.trim();
            const date = document.getElementById('bkDate').value;
            const notes = document.getElementById('bkNotes').value.trim();

            const selected = document.querySelector('#packageList .option-card.selected');
            const pkg = selected ? selected.dataset.package : 'Basic';
            const price = selected ? selected.dataset.price : '';

            if (!name || !phone || !type || !date) {
                alert('يرجى إدخال الاسم، رقم التواصل، نوع الجلسة والتاريخ.');
                return;
            }

            const message =
`مرحبا داليا ستوديو 🌸\nأرغب بحجز جلسة تصوير:\n\nالاسم: ${name}\nرقم التواصل: ${phone}\nنوع الجلسة: ${type}\nالتاريخ المقترح: ${date}\nالباقة: ${pkg} ${price}\nملاحظات: ${notes || 'لا يوجد'}\n\nشكراً لكم!`;

            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            const btn = document.getElementById('whatsappBtn');
            btn.href = url;
            window.open(url, '_blank');
        }

        document.getElementById('whatsappBtn').addEventListener('click', sendWhatsAppBooking);

        // تحريك دخول عناصر الحجز
        gsap.from('#booking .booking-fields .form-group', {
            scrollTrigger: { trigger: '#booking', start: 'top 70%' },
            
        });
        gsap.from('#booking .option-card', {
            scrollTrigger: { trigger: '#booking', start: 'top 70%' },
            opacity: 0, y: 20, duration: 0.6, stagger: 0.08, delay: 0.1
        });
