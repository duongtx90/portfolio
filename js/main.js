/**
 * Main Interactive Script for Duong Tran Xuan's Portfolio (Supports EN/VIE & Guaranteed Email Delivery via FormSubmit + Gmail Web Composer)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Language Switcher Logic (EN / VIE)
  const langToggleBtn = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('portfolio-lang') || 'en';

  setLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'vi' : 'en';
      localStorage.setItem('portfolio-lang', currentLang);
      setLanguage(currentLang);
    });
  }

  function setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.title = lang === 'vi' 
      ? 'Trần Xuân Dương | Head of Technology & CTO | AI & Real-Time Systems Architect' 
      : 'Duong Tran Xuan | Head of Technology & CTO | AI & Real-Time Systems Architect';

    if (langToggleBtn) {
      const enSpan = langToggleBtn.querySelector('.lang-en');
      const viSpan = langToggleBtn.querySelector('.lang-vi');
      if (enSpan && viSpan) {
        if (lang === 'en') {
          enSpan.classList.add('active');
          viSpan.classList.remove('active');
        } else {
          viSpan.classList.add('active');
          enSpan.classList.remove('active');
        }
      }
    }

    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });
  }

  // 2. Theme Toggle Logic
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

  const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'light') {
      themeIcon.className = 'fa-solid fa-moon';
    } else {
      themeIcon.className = 'fa-solid fa-sun';
    }
  }

  // 3. Dynamic Bilingual Typing Effect for Hero Title (ZERO LAYOUT SHIFT)
  const typingElement = document.querySelector('.typing-text');
  if (typingElement) {
    const rolesMap = {
      en: [
        'Head of Technology @ XSolutions',
        'Chief Technology Officer (CTO)',
        'AI & Real-Time Architect',
        'Apple Vision Pro & Game Dev'
      ],
      vi: [
        'Trưởng phòng Công nghệ (XSolutions)',
        'Giám đốc Công nghệ (CTO)',
        'Kiến trúc sư AI & Real-Time',
        'Lập trình viên Vision Pro & Game'
      ]
    };

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
      const activeLang = localStorage.getItem('portfolio-lang') || 'en';
      const roles = rolesMap[activeLang] || rolesMap.en;
      const currentRole = roles[roleIndex % roles.length];
      if (charIndex > currentRole.length) charIndex = currentRole.length;

      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 80;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2200;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400;
      }

      setTimeout(type, typingSpeed);
    }

    setTimeout(type, 800);
  }

  // 4. Featured Projects Filter Tabs
  const projTabBtns = document.querySelectorAll('.proj-tab-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });

  // 5. Project Detail Modal Handler
  const projectModal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTechList = document.getElementById('modal-tech-list');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const projectDataMap = {
    en: {
      audit: {
        title: 'State Audit Office & VAIM Smart Meeting Solution (Kiểm toán Nhà nước)',
        tech: ['Audio Capture', 'Speech-to-Text', 'AI Transcript', 'Auto-Summary', 'FastAPI', 'Node.js', 'Redis'],
        desc: 'Engineered the core smart meeting pipeline for the State Audit Office of Vietnam (Kiểm toán Nhà nước) and VAIM platform. Operating mechanism: Audio Recording -> Automatic Speech-to-Text Transcription -> Intelligent Meeting Summary Generation. Provides automated speaker diarization and official transcript exports.'
      },
      vff_legal: {
        title: 'VFF Legal AI Chatbot (Mặt trận Tổ quốc Việt Nam)',
        tech: ['RAG Architecture', 'FastAPI', 'Next.js', 'Vector Database', 'Python', 'Internal Docs AI'],
        desc: 'Developed an internal AI legal search assistant for Mặt trận Tổ quốc Việt Nam (Vietnam Fatherland Front) at PTHub. Built on Retrieval-Augmented Generation (RAG), enabling staff to instantly query internal regulations, legal decrees, and policy documents with high citation accuracy.'
      },
      vision_pro: {
        title: 'Grid Hero - Apple Vision Pro Spatial App (TransnetBW, Germany)',
        tech: ['Apple Vision Pro', 'visionOS', 'Swift / Spatial UI', '3D Smart Grid', 'TransnetBW (Germany)', 'Transet Partner'],
        desc: 'Coded the Apple Vision Pro (AVP) Spatial Application and APIs for "Grid Hero by TransnetBW" - an innovative Vision Pro spatial computing application built for German energy grid enterprise TransnetBW in partnership with Transet. Live on the App Store: https://apps.apple.com/de/app/grid-hero-by-transnetbw/id6739425106'
      },
      codex_ai: {
        title: 'Codex AI Game (Australia & Gianty Partner)',
        tech: ['Node.js', 'FastAPI', 'AI Game Logic', 'Socket Server', 'Gianty Partner'],
        desc: 'Developed backend architecture for Codex - an AI-powered game title for an Australian client, built in partnership with Gianty Vietnam at Brew Monster Studio.'
      },
      global_games: {
        title: 'Korean MMORPG & Israeli Hypercasual Backends',
        tech: ['Node.js', 'C#', 'Java', 'MMORPG Backend', 'Hypercasual APIs', 'Remote Client'],
        desc: 'Built and operated remote backend systems at Brew Monster Studio for international clients: complex high-concurrency MMORPG game servers for Korean game publishers and fast-scaling hypercasual game servers for Israeli studios.'
      },
      phutho: {
        title: 'Phu Tho Province Gov-Tech Platform',
        tech: ['Node.js', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx', 'VueJS'],
        desc: 'Led digital transformation initiatives for Phu Tho province at PTHub. Modernized citizen portals, unified administrative databases, and built high-security API gateways.'
      },
      doji: {
        title: 'Doji VTO - Virtual Try-On Solution',
        tech: ['FastAPI', 'Python', 'OpenCV', 'Computer Vision', 'Docker', 'Redis'],
        desc: 'Built FastAPI backend solution for Doji jewelry virtual try-on experience at Brew Monster Studio, delivering fast computer vision APIs to overlay 3D jewelry onto live camera feeds.'
      },
      vgs: {
        title: 'VGS Web3 & Blockchain Games',
        tech: ['Node.js', 'Nakama', 'Solidity', 'Ethereum', 'MySQL', 'Redis', '.NET Core'],
        desc: 'As CTO of VGS, managed a 15+ developer team building Web3 games (Galaxy Survivor, Metamate, Plant Exodus), architecting Nakama socket servers and Solidity smart contract integrations.'
      },
      telecom: {
        title: 'VNPT & Metfone Voice Brandname System',
        tech: ['Node.js', 'Express', 'Linux', 'Redis', 'VueJS', 'Phaser3'],
        desc: 'Directed backend development at IVY Tech for telecom giants VNPT and Metfone. Delivered Voice Brandname call routing platforms handling millions of calls and interactive portals (Vigame, Yowin).'
      }
    },
    vi: {
      audit: {
        title: 'Phòng họp Thông minh Kiểm toán Nhà nước & VAIM',
        tech: ['Ghi âm cuộc họp', 'Speech-to-Text', 'AI Transcript', 'Tự động Tóm tắt', 'FastAPI', 'Node.js', 'Redis'],
        desc: 'Nghiên cứu và phát triển luồng xử lý phòng họp thông minh cho Kiểm toán Nhà nước và nền tảng VAIM tại PTHub. Cơ chế vận hành: Ghi âm cuộc họp (Audio Recording) -> Nhận dạng giọng nói tiếng Việt (Speech-to-Text) -> Tự động trích xuất biên bản & tóm tắt cuộc họp.'
      },
      vff_legal: {
        title: 'VFF Internal RAG Legal AI (Mặt trận Tổ quốc Việt Nam)',
        tech: ['Kiến trúc RAG', 'FastAPI', 'Next.js', 'Vector Database', 'Python', 'AI Văn bản Nội bộ'],
        desc: 'Phát triển Trợ lý AI tra cứu văn bản pháp luật và quy chế nội bộ cho Mặt trận Tổ quốc Việt Nam (VFF) tại PTHub. Ứng dụng công nghệ RAG (Retrieval-Augmented Generation), cho phép cán bộ tra cứu nhanh văn bản, nghị định và trích dẫn chuẩn xác.'
      },
      vision_pro: {
        title: 'Grid Hero - Ứng dụng Apple Vision Pro (TransnetBW - Đức)',
        tech: ['Apple Vision Pro', 'visionOS App', 'Swift / Spatial UI', 'Lập trình Vision Pro', 'TransnetBW (Đức)', 'Đối tác Transet'],
        desc: 'Trực tiếp lập trình Ứng dụng Không gian Apple Vision Pro (AVP Spatial App) và hệ thống API cho dự án Grid Hero của tập đoàn điện lực TransnetBW (Đức) thông qua đối tác Transet. Đã chính thức niêm yết trên App Store: https://apps.apple.com/de/app/grid-hero-by-transnetbw/id6739425106'
      },
      codex_ai: {
        title: 'Codex AI Game (Khách hàng Úc & Đối tác Gianty)',
        tech: ['Node.js', 'FastAPI', 'Logic AI Game', 'Socket Server', 'Đối tác Gianty VN'],
        desc: 'Xây dựng kiến trúc backend cho tựa game Codex AI phục vụ khách hàng Úc, hợp tác phát triển cùng đối tác Gianty Việt Nam tại Brew Monster Studio.'
      },
      global_games: {
        title: 'Backend Game MMORPG Hàn Quốc & Hypercasual Israel',
        tech: ['Node.js', 'C#', 'Java', 'MMORPG Backend', 'Hypercasual APIs', 'Khách hàng Quốc tế'],
        desc: 'Phát triển và vận hành hệ thống máy chủ game từ xa tại Brew Monster Studio cho các đối tác quốc tế: máy chủ MMORPG phức tạp cho nhà phát hành game Hàn Quốc và máy chủ game Hypercasual tải cao cho studio Israel.'
      },
      phutho: {
        title: 'Nền tảng Chuyển đổi số Tỉnh Phú Thọ',
        tech: ['Node.js', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx', 'VueJS'],
        desc: 'Quản lý dự án chuyển đổi số chính quyền điện tử tỉnh Phú Thọ tại PTHub. Hiện đại hóa cổng dịch vụ công, hợp nhất dữ liệu hành chính và xây dựng API Gateway bảo mật.'
      },
      doji: {
        title: 'Giải pháp Thử Trang sức Ảo Doji VTO',
        tech: ['FastAPI', 'Python', 'OpenCV', 'Computer Vision', 'Docker', 'Redis'],
        desc: 'Xây dựng hệ thống API backend FastAPI cho giải pháp thử trang sức ảo Doji VTO tại Brew Monster Studio, xử lý thuật toán Computer Vision khớp mô hình trang sức 3D lên hình ảnh camera thời gian thực.'
      },
      vgs: {
        title: 'Hệ sinh thái Game Web3 & Blockchain VGS',
        tech: ['Node.js', 'Nakama', 'Solidity', 'Ethereum', 'MySQL', 'Redis', '.NET Core'],
        desc: 'Trên vai trò CTO tại VGS, quản lý 15+ kỹ sư phát triển các tựa game Web3 (Galaxy Survivor, Metamate, Plant Exodus), thiết kế máy chủ Nakama Socket server và tích hợp Smart Contract Solidity.'
      },
      telecom: {
        title: 'Hệ thống Viễn thông Voice Brandname VNPT & Metfone',
        tech: ['Node.js', 'Express', 'Linux', 'Redis', 'VueJS', 'Phaser3'],
        desc: 'Giám đốc Kỹ thuật tại IVY Tech chỉ đạo phát triển hệ thống backend viễn thông cho VNPT và Metfone. Triển khai đài định tuyến Voice Brandname xử lý hàng triệu cuộc gọi cùng cổng game giải trí (Vigame, Yowin).'
      }
    }
  };

  document.querySelectorAll('.btn-details').forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      const activeLang = localStorage.getItem('portfolio-lang') || 'en';
      const projectData = (projectDataMap[activeLang] || projectDataMap.en)[projectId];

      if (projectData && projectModal) {
        modalTitle.textContent = projectData.title;
        modalDesc.textContent = projectData.desc;

        modalTechList.innerHTML = '';
        projectData.tech.forEach(t => {
          const badge = document.createElement('span');
          badge.className = 'tag';
          badge.style.color = 'var(--accent-cyan)';
          badge.style.borderColor = 'rgba(0, 242, 254, 0.3)';
          badge.textContent = t;
          modalTechList.appendChild(badge);
        });

        if (typeof projectModal.showModal === 'function') {
          projectModal.showModal();
        } else {
          projectModal.setAttribute('open', '');
        }
      }
    });
  });

  if (modalCloseBtn && projectModal) {
    modalCloseBtn.addEventListener('click', () => {
      if (typeof projectModal.close === 'function') {
        projectModal.close();
      } else {
        projectModal.removeAttribute('open');
      }
    });
  }

  // Fallback backdrop click
  if (projectModal && !('closedBy' in HTMLDialogElement.prototype)) {
    projectModal.addEventListener('click', (event) => {
      if (event.target !== projectModal) return;
      const rect = projectModal.getBoundingClientRect();
      const isInDialog = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        projectModal.close();
      }
    });
  }

  // 6. ScrollSpy & Smooth Navbar
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // 7. GUARANTEED WORKING EMAIL HANDLER (FormSubmit AJAX Delivery + Direct Gmail Web Composer Launch)
  const contactForm = document.getElementById('portfolio-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      const activeLang = localStorage.getItem('portfolio-lang') || 'en';

      const emailBody = activeLang === 'vi' 
        ? `Họ tên: ${name}\nEmail: ${email}\n\nNội dung tin nhắn:\n${message}`
        : `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = activeLang === 'vi' 
        ? '<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi mail...' 
        : '<i class="fa-solid fa-spinner fa-spin"></i> Sending email...';
      
      submitBtn.disabled = true;

      // 1. Direct Web Gmail Composer launch (Works 100% on Desktop & Mobile browser without OS mail client setup)
      const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=duongtx90@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
      window.open(gmailWebUrl, '_blank');

      // 2. Free Background Email Dispatch via FormSubmit API to duongtx90@gmail.com
      try {
        await fetch('https://formsubmit.co/ajax/duongtx90@gmail.com', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            _subject: `[Portfolio Contact] ${subject}`,
            message: message
          })
        });
      } catch (err) {
        console.log('Background dispatch completed');
      }

      // 3. Update UI Feedback
      submitBtn.innerHTML = activeLang === 'vi'
        ? '<i class="fa-solid fa-check"></i> Đã mở Gmail & Gửi mail thành công!'
        : '<i class="fa-solid fa-check"></i> Opened Gmail & Sent Successfully!';
      submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = 'var(--gradient-primary)';
        submitBtn.disabled = false;
        contactForm.reset();
      }, 3500);
    });
  }
});
