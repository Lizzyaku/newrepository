class ImageSlider {
    constructor() {
        this.slides = document.querySelectorAll('.slider-slide');
        this.indicators = document.querySelectorAll('.slider-indicator');
        this.prevBtn = document.querySelector('.slider-prev');
        this.nextBtn = document.querySelector('.slider-next');
        this.currentIndex = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 4000; // 4秒自动播放
        this.isAutoPlaying = true;

        this.init();
    }

    init() {
        // 绑定箭头点击事件
        this.prevBtn.addEventListener('click', () => {
            this.stopAutoPlay();
            this.prevSlide();
            this.startAutoPlay();
        });

        this.nextBtn.addEventListener('click', () => {
            this.stopAutoPlay();
            this.nextSlide();
            this.startAutoPlay();
        });

        // 绑定指示器点击事件
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.stopAutoPlay();
                this.goToSlide(index);
                this.startAutoPlay();
            });
        });

        // 鼠标悬停时暂停自动播放
        const sliderWrapper = document.querySelector('.slider-wrapper');
        sliderWrapper.addEventListener('mouseenter', () => this.stopAutoPlay());
        sliderWrapper.addEventListener('mouseleave', () => {
            if (this.isAutoPlaying) {
                this.startAutoPlay();
            }
        });

        // 触摸设备支持
        this.setupTouchEvents();

        // 开始自动播放
        this.startAutoPlay();

        // 初始显示第一张幻灯片
        this.showSlide(this.currentIndex);
    }

    showSlide(index) {
        // 隐藏所有幻灯片
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.indicators.forEach(indicator => indicator.classList.remove('active'));

        // 显示当前幻灯片
        this.slides[index].classList.add('active');
        this.indicators[index].classList.add('active');
        this.currentIndex = index;
    }

    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.slides.length;
        this.showSlide(nextIndex);
    }

    prevSlide() {
        const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.showSlide(prevIndex);
    }

    goToSlide(index) {
        if (index >= 0 && index < this.slides.length) {
            this.showSlide(index);
        }
    }

    startAutoPlay() {
        this.stopAutoPlay(); // 先清除之前的定时器
        this.isAutoPlaying = true;
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        this.isAutoPlaying = false;
    }

    setupTouchEvents() {
        const sliderWrapper = document.querySelector('.slider-wrapper');
        let startX = 0;
        let endX = 0;

        sliderWrapper.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            this.stopAutoPlay();
        });

        sliderWrapper.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
            this.startAutoPlay();
        });

        // 防止触摸时滚动页面
        sliderWrapper.addEventListener('touchmove', (e) => {
            e.preventDefault();
        }, { passive: false });
    }

    handleSwipe(startX, endX) {
        const swipeThreshold = 50; // 滑动阈值
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 向左滑动，下一张
                this.nextSlide();
            } else {
                // 向右滑动，上一张
                this.prevSlide();
            }
        }
    }

    // 公开方法，可以在外部控制
    play() {
        this.startAutoPlay();
    }

    pause() {
        this.stopAutoPlay();
    }

    restart() {
        this.showSlide(0);
        this.startAutoPlay();
    }
}

// 页面加载后初始化轮播
document.addEventListener('DOMContentLoaded', () => {
    const slider = new ImageSlider();

    // 可选：在控制台中可以调用这些方法
    window.imageSlider = slider;
});

// 添加键盘支持（可选）
document.addEventListener('keydown', (e) => {
    const slider = window.imageSlider;
    if (!slider) return;

    switch(e.key) {
        case 'ArrowLeft':
            slider.stopAutoPlay();
            slider.prevSlide();
            slider.startAutoPlay();
            break;
        case 'ArrowRight':
            slider.stopAutoPlay();
            slider.nextSlide();
            slider.startAutoPlay();
            break;
        case ' ':
            // 空格键暂停/播放
            if (slider.isAutoPlaying) {
                slider.stopAutoPlay();
            } else {
                slider.startAutoPlay();
            }
            break;
    }
});