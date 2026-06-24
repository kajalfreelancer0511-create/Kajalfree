// Nisha Bansal Portfolio - Interactive Functionality

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle Management
  initTheme();

  // 2. Load Portfolio Statistics Counters
  initCounters();

  // 3. Render and Manage Career Timeline
  initTimeline();

  // 4. Render and Manage Skills Matrix
  initSkills();

  // 5. Render and Manage Project Portfolio (Filter, Search, Detail Modal)
  initPortfolio();

  // 6. Initialize Dialux Micro-Calculator
  initDialuxCalc();

  // 7. Testimonials Carousel (Simple auto-play slider)
  initTestimonials();

  // 8. Contact Form Simulation
  initContactForm();

  // 9. Smooth Scrolling
  initSmoothScroll();
});

/* ==========================================================================
   1. Theme Management (Dark / Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  // Check local storage or system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Default to dark theme (Architectural Night Theme)
  const defaultTheme = savedTheme || 'dark';
  document.documentElement.setAttribute('data-theme', defaultTheme);
  updateThemeUI(defaultTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Smooth transition styling hook
    document.body.classList.add('theme-transitioning');
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeUI(newTheme);
    
    setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 400);
  });
}

function updateThemeUI(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  
  const icon = themeToggle.querySelector('i');
  const label = themeToggle.querySelector('.theme-label');
  
  if (theme === 'dark') {
    if (icon) icon.className = 'fas fa-sun';
    if (label) label.textContent = 'Day Mode';
  } else {
    if (icon) icon.className = 'fas fa-moon';
    if (label) label.textContent = 'Night Mode';
  }
}

/* ==========================================================================
   2. Statistics Counter Animation
   ========================================================================== */
function initCounters() {
  const statsSection = document.querySelector('.stats-section');
  if (!statsSection) return;

  const counters = document.querySelectorAll('.stat-number');
  let animated = false;

  const countUp = (counter) => {
    const targetText = counter.getAttribute('data-target');
    // Extract numerical value and suffix (e.g., "17+", "12+", "20-30%", "12%")
    const numberMatch = targetText.match(/(\d+)/);
    if (!numberMatch) return;
    
    const targetVal = parseInt(numberMatch[1], 10);
    const suffix = targetText.replace(numberMatch[1], '');
    const prefix = targetText.startsWith('₹') ? '₹' : '';
    const cleanSuffix = suffix.replace('₹', '');
    
    let startVal = 0;
    const duration = 1500; // ms
    const startTime = performance.now();

    const updateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * targetVal);
      
      counter.textContent = `${prefix}${currentVal}${cleanSuffix}`;
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        counter.textContent = targetText; // Ensure exact final string
      }
    };

    requestAnimationFrame(updateCount);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        counters.forEach(counter => countUp(counter));
        animated = true;
        observer.unobserve(statsSection);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(statsSection);
}

/* ==========================================================================
   3. Career Timeline
   ========================================================================== */
function initTimeline() {
  const timelineTrack = document.getElementById('timeline-track');
  const timelineDetails = document.getElementById('timeline-details-content');
  if (!timelineTrack || !timelineDetails || !window.PORTFOLIO_DATA) return;

  const timelineData = window.PORTFOLIO_DATA.timeline;
  
  // Render timeline nodes
  timelineTrack.innerHTML = '';
  timelineData.forEach((milestone, index) => {
    const node = document.createElement('div');
    node.className = `timeline-node ${index === 1 ? 'active' : ''}`; // default active Panasonic
    node.setAttribute('data-index', index);
    node.innerHTML = `
      <div class="node-marker"><i class="fas ${milestone.logo || 'fa-briefcase'}"></i></div>
      <div class="node-label">
        <span class="node-year">${milestone.duration.split(' - ')[0]}</span>
        <span class="node-company">${milestone.company}</span>
      </div>
    `;
    
    node.addEventListener('click', () => {
      document.querySelectorAll('.timeline-node').forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      displayTimelineDetail(milestone);
    });
    
    timelineTrack.appendChild(node);
  });

  // Display default detail (Panasonic - index 1)
  displayTimelineDetail(timelineData[1]);
}

function displayTimelineDetail(milestone) {
  const detailsContainer = document.getElementById('timeline-details-content');
  if (!detailsContainer) return;

  // Add transition class
  detailsContainer.classList.add('fade-out');

  setTimeout(() => {
    const responsibilitiesHtml = milestone.responsibilities
      .map(r => `<li><i class="fas fa-arrow-right"></i> ${r}</li>`).join('');
    
    const achievementsHtml = milestone.achievements
      .map(a => `<li><i class="fas fa-check-circle"></i> <strong>${a.split(':')[0]}:</strong>${a.split(':').slice(1).join(':')}</li>`).join('');

    detailsContainer.innerHTML = `
      <div class="timeline-detail-header">
        <div>
          <h3>${milestone.role}</h3>
          <h4>${milestone.company} <span class="timeline-location"><i class="fas fa-map-marker-alt"></i> ${milestone.location}</span></h4>
        </div>
        <div class="timeline-period">
          <i class="far fa-calendar-alt"></i> ${milestone.duration}
        </div>
      </div>
      <div class="timeline-detail-body">
        <div class="timeline-detail-col">
          <h5>Core Responsibilities</h5>
          <ul class="timeline-list">${responsibilitiesHtml}</ul>
        </div>
        <div class="timeline-detail-col">
          <h5>Key Milestones & Achievements</h5>
          <ul class="timeline-list achievement-list">${achievementsHtml}</ul>
        </div>
      </div>
    `;

    detailsContainer.classList.remove('fade-out');
  }, 200);
}

/* ==========================================================================
   4. Core Competencies Skill Matrix
   ========================================================================== */
function initSkills() {
  const tabs = document.querySelectorAll('.skills-tab-btn');
  const skillsContainer = document.getElementById('skills-container');
  if (tabs.length === 0 || !skillsContainer || !window.PORTFOLIO_DATA) return;

  const renderSkills = (category) => {
    skillsContainer.innerHTML = '';
    const skillsList = window.PORTFOLIO_DATA.skills[category];
    
    skillsList.forEach(skill => {
      const skillCard = document.createElement('div');
      skillCard.className = 'skill-card';
      skillCard.innerHTML = `
        <div class="skill-info">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-val">${skill.level}%</span>
        </div>
        <div class="skill-bar-bg">
          <div class="skill-bar-fill" style="width: 0%"></div>
        </div>
      `;
      skillsContainer.appendChild(skillCard);
      
      // Animate filling the bar
      setTimeout(() => {
        const fill = skillCard.querySelector('.skill-bar-fill');
        if (fill) fill.style.width = `${skill.level}%`;
      }, 50);
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderSkills(tab.getAttribute('data-category'));
    });
  });

  // Default render (technical)
  renderSkills('technical');
}

/* ==========================================================================
   5. Project Portfolio Gallery (Filter, Search, Modal Details)
   ========================================================================== */
function initPortfolio() {
  const portfolioGrid = document.getElementById('portfolio-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('project-search');
  if (!portfolioGrid || !window.PORTFOLIO_DATA) return;

  const projects = window.PORTFOLIO_DATA.projects;
  let activeFilter = 'all';
  let searchQuery = '';

  const renderProjects = () => {
    portfolioGrid.innerHTML = '';
    
    const filtered = projects.filter(p => {
      const matchesCategory = activeFilter === 'all' || p.category === activeFilter;
      const matchesSearch = searchQuery === '' || 
        p.title.toLowerCase().includes(searchQuery) ||
        p.description.toLowerCase().includes(searchQuery) ||
        p.client.toLowerCase().includes(searchQuery) ||
        p.location.toLowerCase().includes(searchQuery) ||
        p.techUsed.some(t => t.toLowerCase().includes(searchQuery));
        
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      portfolioGrid.innerHTML = `
        <div class="no-projects">
          <i class="fas fa-search-minus"></i>
          <p>No projects match your search query. Try typing 'Sports' or 'Panasonic'.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card fade-in';
      card.innerHTML = `
        <div class="project-img-wrapper">
          <img src="${p.image}" alt="${p.title}" onerror="this.src='data:image/svg+xml;charset=UTF-8,%3Csvg width=%22800%22 height=%22400%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%231a2636%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-family=%22Outfit%22 font-size=%2224%22 fill=%22%23d4af37%22 text-anchor=%22middle%22%3E${p.title}%3C/text%3E%3C/svg%3E'">
          <div class="project-overlay">
            <span class="view-details-btn">Case Study <i class="fas fa-arrow-right"></i></span>
          </div>
        </div>
        <div class="project-content">
          <span class="project-tag">${p.subCategory}</span>
          <h4 class="project-card-title">${p.title}</h4>
          <p class="project-card-excerpt">${p.description.substring(0, 110)}...</p>
          <div class="project-card-meta">
            <span><i class="fas fa-map-marker-alt"></i> ${p.location}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openProjectModal(p));
      portfolioGrid.appendChild(card);
    });
  };

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter');
      renderProjects();
    });
  });

  // Search input event
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderProjects();
    });
  }

  // Modal close trigger
  const closeModal = document.querySelector('.modal-close');
  const projectModal = document.getElementById('project-modal');
  if (closeModal && projectModal) {
    closeModal.addEventListener('click', () => {
      projectModal.classList.remove('active');
      document.body.style.overflow = 'auto'; // Re-enable scroll
    });

    // Close on click outside modal content
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Initial render
  renderProjects();
}

function openProjectModal(project) {
  const modal = document.getElementById('project-modal');
  const title = document.getElementById('modal-title');
  const subtitle = document.getElementById('modal-subtitle');
  const location = document.getElementById('modal-location');
  const client = document.getElementById('modal-client');
  const desc = document.getElementById('modal-desc');
  const challenges = document.getElementById('modal-challenges');
  const solutions = document.getElementById('modal-solutions');
  const results = document.getElementById('modal-results');
  const techTags = document.getElementById('modal-tech-tags');
  const modalImg = document.getElementById('modal-img');

  if (!modal) return;

  // Populate data
  title.textContent = project.title;
  subtitle.textContent = project.subCategory;
  location.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${project.location}`;
  client.innerHTML = `<i class="fas fa-building"></i> Client: <strong>${project.client}</strong>`;
  desc.textContent = project.description;
  challenges.textContent = project.challenges;
  solutions.textContent = project.solutions;
  results.textContent = project.results;

  // Image fallback
  if (modalImg) {
    modalImg.src = project.image;
    modalImg.onerror = function() {
      this.src = `data:image/svg+xml;charset=UTF-8,%3Csvg width="800" height="400" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="100%25" height="100%25" fill="%231a2636"/%3E%3Ctext x="50%25" y="50%25" font-family="Outfit" font-size="28" fill="%23d4af37" text-anchor="middle"%3E${project.title}%3C/text%3E%3C/svg%3E`;
    };
  }

  // Tech tags
  techTags.innerHTML = '';
  project.techUsed.forEach(tech => {
    const span = document.createElement('span');
    span.className = 'tech-tag';
    span.textContent = tech;
    techTags.appendChild(span);
  });

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/* ==========================================================================
   6. Dialux Micro-Calculator Widget
   ========================================================================== */
function initDialuxCalc() {
  const fieldSelect = document.getElementById('calc-field-type');
  const wattSlider = document.getElementById('calc-wattage');
  const angleSlider = document.getElementById('calc-beam-angle');
  
  const valWatt = document.getElementById('val-wattage');
  const valAngle = document.getElementById('val-beam-angle');
  
  const resLux = document.getElementById('res-lux');
  const resUniformity = document.getElementById('res-uniformity');
  const resRating = document.getElementById('res-rating');
  const gridVisualizer = document.getElementById('calc-grid-visualizer');

  if (!fieldSelect || !wattSlider || !angleSlider) return;

  const calculateLux = () => {
    const fieldType = fieldSelect.value;
    const wattage = parseInt(wattSlider.value, 10);
    const beamAngle = parseInt(angleSlider.value, 10);

    valWatt.textContent = `${wattage} W`;
    valAngle.textContent = `${beamAngle}°`;

    let lux = 0;
    let uniformity = 0.0;
    let rating = "";
    
    // Core parameters mapping
    if (fieldType === 'football') {
      // Area ~ 7000 m2. Masts: 4. Luminaire Quantity: 36
      // Standard Formula: E = (Flux * Qty * CU * MF) / Area
      // Deployed watts influence light output. Efficiency = 130 lm/W.
      const flux = wattage * 130;
      const totalFlux = flux * 36;
      
      // Beam angle affects Coefficient of Utilization (CU)
      // Standard floodlight: best CU around 15° for stadium poles (narrow beam targets pitch better)
      let cu = 0.45;
      if (beamAngle === 15) cu = 0.70;
      else if (beamAngle === 30) cu = 0.55;
      else if (beamAngle === 60) cu = 0.35;
      
      lux = Math.round((totalFlux * cu * 0.8) / 7140);
      
      // Uniformity: narrow beam has higher variance unless fully aimed, standard floodlights achieve:
      if (beamAngle === 15) uniformity = 0.85;
      else if (beamAngle === 30) uniformity = 0.72;
      else uniformity = 0.55;
      
      if (lux >= 500 && uniformity >= 0.7) {
        rating = "Class II - High School & Regional Tournament Standard (Excellent)";
      } else if (lux >= 300 && uniformity >= 0.6) {
        rating = "Class III - Amateur Training / Club Match Standard (Good)";
      } else {
        rating = "Substandard - High energy loss or dark spots (Review Design)";
      }
      
    } else if (fieldType === 'warehouse') {
      // Area ~ 3000 m2. Aisles. Highbays. Qty: 60
      const flux = wattage * 145; // highbay high efficacy
      const totalFlux = flux * 60;
      
      // Racks require linear distribution (narrower 30°x90° is better than wide 60°/90°)
      let cu = 0.30;
      if (beamAngle === 30) cu = 0.65; // linear aisle optics
      else if (beamAngle === 60) cu = 0.50;
      else if (beamAngle === 15) cu = 0.35; // too narrow, creates hot spots

      lux = Math.round((totalFlux * cu * 0.85) / 3000);
      
      if (beamAngle === 30) uniformity = 0.78;
      else if (beamAngle === 60) uniformity = 0.62;
      else uniformity = 0.41; // narrow spots create dark zones in between
      
      if (lux >= 200 && uniformity >= 0.6) {
        rating = "Safe Industrial standard for Racking & Forklift Operations (Excellent)";
      } else if (lux >= 100 && uniformity >= 0.4) {
        rating = "Standard Loading Dock and Open Storage level (Satisfactory)";
      } else {
        rating = "Underlit - Risk of operator error and poor barcode scanning (Unsatisfactory)";
      }
      
    } else if (fieldType === 'museum') {
      // Small gallery ~ 250 m2. Qty: 20 Track Lights.
      const flux = wattage * 95; // Museum high CRI lights are less efficient but higher quality
      const totalFlux = flux * 20;
      
      // Track spotlights focus narrow beams onto artwork
      let cu = 0.20;
      if (beamAngle === 15) cu = 0.50; // sharp contrast
      else if (beamAngle === 30) cu = 0.40;
      else cu = 0.25;

      lux = Math.round((totalFlux * cu * 0.9) / 250);
      
      // Museum lighting values contrast over high uniformity (uniformity is lower on purpose to highlight artwork)
      if (beamAngle === 15) uniformity = 0.30; // High contrast focus
      else if (beamAngle === 30) uniformity = 0.50;
      else uniformity = 0.70; // too floodlit, lost dramatic museum aesthetic
      
      if (lux >= 150 && lux <= 350 && beamAngle === 15) {
        rating = "Precise Spotlight Accentuation - Minimal UV degradation (Perfect for Galleries)";
      } else if (lux > 400) {
        rating = "Overexposed - Danger of damage to painting pigments (High Risk)";
      } else {
        rating = "General Gallery ambient lighting - Lacks theatrical focus (Standard)";
      }
    }

    // Render numbers
    resLux.textContent = `${lux} Lux`;
    resUniformity.textContent = uniformity.toFixed(2);
    resRating.textContent = rating;

    // Dynamically render visual grid intensity
    updateGridVisualizer(lux, uniformity, beamAngle);
  };

  const updateGridVisualizer = (lux, uniformity, angle) => {
    gridVisualizer.innerHTML = '';
    const cols = 6;
    const rows = 4;
    const totalCells = cols * rows;
    
    // Generate simulated lux audit points on grid
    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement('div');
      cell.className = 'visual-grid-cell';
      
      // Calculate random light distribution based on uniformity and lux
      const variance = (1 - uniformity) * 1.5; // higher variance = lower uniformity
      const cellFactor = 1 + (Math.sin(i * 1.7) * variance * 0.4) - (variance * 0.2);
      const cellLux = Math.max(0, Math.round(lux * cellFactor));
      
      // Heatmap color calculations
      let intensity = Math.min(cellLux / 700, 1); // Normalize to 700 lux max
      
      // CSS Background colors based on lux
      // 0 = Dark blue/black, 0.5 = Gold/Orange, 1 = White/Yellow
      let bg = '';
      if (intensity < 0.1) {
        bg = 'rgba(10, 25, 47, 0.9)';
      } else if (intensity < 0.4) {
        bg = `rgba(23, 42, 69, ${0.4 + intensity})`;
      } else {
        // glowing gold highlights representing spot aiming
        bg = `rgba(212, 175, 55, ${intensity})`;
      }
      
      cell.style.backgroundColor = bg;
      cell.innerHTML = `<span class="cell-val">${cellLux}</span>`;
      gridVisualizer.appendChild(cell);
    }
  };

  // Add event listeners
  fieldSelect.addEventListener('change', calculateLux);
  wattSlider.addEventListener('input', calculateLux);
  angleSlider.addEventListener('input', calculateLux);

  // Initial calculation
  calculateLux();
}

/* ==========================================================================
   7. Testimonials Slider
   ========================================================================== */
function initTestimonials() {
  const testimonials = document.querySelectorAll('.testimonial-slide');
  if (testimonials.length === 0) return;

  let currentIdx = 0;
  
  const showSlide = (idx) => {
    testimonials.forEach((slide, index) => {
      slide.classList.remove('active');
      if (index === idx) {
        slide.classList.add('active');
      }
    });
  };

  // Auto transition every 6 seconds
  setInterval(() => {
    currentIdx = (currentIdx + 1) % testimonials.length;
    showSlide(currentIdx);
  }, 6000);

  // Initialize
  showSlide(0);
}

/* ==========================================================================
   8. Contact Form Verification
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('portfolio-contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple verification
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const msg = document.getElementById('contact-msg').value;

    if (!name || !email || !msg) {
      showFormFeedback('Please fill out all required fields.', 'error');
      return;
    }

    // Simulate submission progress
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
      showFormFeedback(`Thank you, ${name}! Your message has been received. I will get back to you shortly.`, 'success');
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 1500);
  });
}

function showFormFeedback(message, type) {
  const feedbackNode = document.createElement('div');
  feedbackNode.className = `form-feedback ${type}`;
  feedbackNode.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  
  const container = document.querySelector('.contact-form-wrapper');
  if (!container) return;

  // Clear existing
  const oldFeedback = container.querySelector('.form-feedback');
  if (oldFeedback) oldFeedback.remove();

  container.appendChild(feedbackNode);

  // Auto remove after 5 seconds
  setTimeout(() => {
    feedbackNode.classList.add('fade-out');
    setTimeout(() => feedbackNode.remove(), 500);
  }, 5000);
}

/* ==========================================================================
   9. Smooth Scroll & Header Shrink
   ========================================================================== */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;
      
      // Compensate for fixed header
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });

  // Header shrink on scroll
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('shrunk');
    } else {
      header.classList.remove('shrunk');
    }
  });
}
