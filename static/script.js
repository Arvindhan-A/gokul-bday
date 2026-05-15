document.addEventListener('DOMContentLoaded', function() {
  initStars();
  initConfetti();
  initReveal();
  initPhotos();
  initLightbox();
  initInteractive();
  initExport();
});

function initStars() {
  const hero = document.querySelector('.hero-bg');
  if (!hero) return;
  
  for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 2 + 's';
    star.style.width = (2 + Math.random() * 2) + 'px';
    star.style.height = star.style.width;
    hero.appendChild(star);
  }
}

function initConfetti() {
  const cv = document.getElementById('cc');
  if (!cv) return;
  
  const cx = cv.getContext('2d');
  let particles = [];
  
  const rootStyle = getComputedStyle(document.documentElement);
  const glow = rootStyle.getPropertyValue('--glow').trim();
  const ice = rootStyle.getPropertyValue('--ice').trim();
  const sky = rootStyle.getPropertyValue('--sky').trim();
  const cloud = rootStyle.getPropertyValue('--cloud').trim();
  const cream = rootStyle.getPropertyValue('--cream').trim();
  
  const colors = [glow, ice, sky, cloud, cream];
  
  function resize() {
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
  }
  
  resize();
  window.addEventListener('resize', resize);
  
  function burst() {
    for (let i = 0; i < 150; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = Math.random() > 0.5 ? 'rect' : 'circle';
      
      particles.push({
        x: Math.random() * cv.width,
        y: -20 - Math.random() * 100,
        w: shape === 'circle' ? 0 : 4 + Math.random() * 10,
        h: shape === 'circle' ? 0 : 4 + Math.random() * 10,
        r: shape === 'circle' ? 3 + Math.random() * 6 : 0,
        c: color,
        vx: (Math.random() - 0.5) * 6,
        vy: 2 + Math.random() * 4,
        angle: Math.random() * 360,
        spin: (Math.random() - 0.5) * 15,
        life: 1
      });
    }
    if (!animating) animate();
  }
  
  let animating = false;
  
  function animate() {
    animating = true;
    cx.clearRect(0, 0, cv.width, cv.height);
    
    particles = particles.filter(p => p.life > 0.02);
    
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.angle += p.spin;
      p.life -= 0.005;
      
      cx.save();
      cx.globalAlpha = p.life;
      cx.translate(p.x, p.y);
      cx.rotate(p.angle * Math.PI / 180);
      cx.fillStyle = p.c;
      
      if (p.r > 0) {
        cx.beginPath();
        cx.arc(0, 0, p.r, 0, Math.PI * 2);
        cx.fill();
      } else {
        cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      cx.restore();
    });
    
    if (particles.length > 0) {
      requestAnimationFrame(animate);
    } else {
      animating = false;
    }
  }
  
  setTimeout(burst, 400);
}

function initReveal() {
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.reveal').forEach(function(el) {
    observer.observe(el);
  });
}

function initPhotos() {
  document.querySelectorAll('.photo-slot').forEach(function(slot) {
    slot.addEventListener('click', function() {
      const img = slot.querySelector('img');
      if (img && img.src) {
        openLightbox(img.src);
      }
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox-close');
  
  if (!lightbox) return;
  
  window.openLightbox = function(src) {
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
  
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

function initInteractive() {
  const title = document.querySelector('.hero h1');
  if (title) {
    title.addEventListener('click', function() {
      initConfetti();
      title.style.animation = 'none';
      setTimeout(function() {
        title.style.animation = 'glitch 3s infinite, fadeInUp 1s ease 0.4s both';
      }, 10);
    });
  }
  
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      document.querySelector('.achievement').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(function() {
    toast.classList.remove('show');
  }, 3500);
}

function initExport() {
  const exportBtn = document.getElementById('export-btn');
  const messageSection = document.getElementById('message-section');
  
  if (!exportBtn || !messageSection) return;
  
  exportBtn.addEventListener('click', function() {
    exportAsImage(messageSection, 'happy-birthday-gokul.png');
  });
}

function exportAsImage(element, filename) {
  showToast('Creating your image...');
  
  if (typeof html2canvas !== 'undefined') {
    html2canvas(element, {
      backgroundColor: '#142d45',
      scale: 2,
      useCORS: true,
      logging: false
    }).then(function(canvas) {
      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('Image saved! Ready to share');
    }).catch(function(err) {
      showToast('Saved! Now share it from your gallery');
    });
  } else {
    showToast('Screenshot this message to share');
  }
}