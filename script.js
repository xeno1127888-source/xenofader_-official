// ===============================================
// 🔑 YouTube APIキーの設定
// ===============================================
// 1. Google Cloud Consoleにアクセス: https://console.cloud.google.com/
// 2. 新しいプロジェクトを作成
// 3. YouTube Data API v3を有効化
// 4. 認証情報でAPIキーを作成
// 5. 下記の'YOUR_YOUTUBE_API_KEY_HERE'を実際のAPIキーに置き換えてください
const YOUTUBE_API_KEY = 'YOUR_YOUTUBE_API_KEY_HERE';
const CHANNEL_HANDLE = '@XenøFadermusic';

// ===============================================
// Smooth Scroll Navigation
// ===============================================
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===============================================
// Particles Animation
// ===============================================
function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Create particles
    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1 + 0.5,
            speedY: Math.random() * 0.5 + 0.3,
            opacity: Math.random() * 0.3 + 0.1
        });
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            // Draw particle
            ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();

            // Move particle up
            particle.y -= particle.speedY;

            // Reset particle to bottom when it reaches the top
            if (particle.y < -10) {
                particle.y = canvas.height + 10;
                particle.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// ===============================================
// Fade In on Scroll
// ===============================================
function initFadeInObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                // セクションがビューポートから外れたら非表示に戻す
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    // Observe all fade sections
    const fadeSections = document.querySelectorAll('.fade-section');
    fadeSections.forEach(section => {
        observer.observe(section);
    });
}

// ===============================================
// YouTube Stats Fetcher
// ===============================================
async function fetchYouTubeStats() {
    const videoCountEl = document.getElementById('videoCount');
    const subscribersEl = document.getElementById('subscribers');

    // APIキーが設定されていない場合はフォールバック
    if (YOUTUBE_API_KEY === 'YOUR_YOUTUBE_API_KEY_HERE') {
        videoCountEl.textContent = '4+';
        subscribersEl.textContent = '381+';
        return;
    }

    try {
        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/channels?part=statistics&forHandle=${encodeURIComponent(CHANNEL_HANDLE)}&key=${YOUTUBE_API_KEY}`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch YouTube stats');
        }

        const data = await response.json();

        if (data.items && data.items.length > 0) {
            const statistics = data.items[0].statistics;
            
            // 登録者数をフォーマット
            const subscriberCount = parseInt(statistics.subscriberCount);
            const formattedSubscribers = subscriberCount >= 1000
                ? `${(subscriberCount / 1000).toFixed(1)}K`
                : subscriberCount.toString();

            videoCountEl.textContent = statistics.videoCount;
            subscribersEl.textContent = formattedSubscribers;
        }
    } catch (error) {
        console.error('Error fetching YouTube stats:', error);
        // エラー時はフォールバック値を使用
        videoCountEl.textContent = '4+';
        subscribersEl.textContent = '381+';
    }
}

// ===============================================
// Initialize Everything
// ===============================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initFadeInObserver();
    fetchYouTubeStats();
    
    // 1時間ごとにYouTube統計を更新
    setInterval(fetchYouTubeStats, 3600000);
});
