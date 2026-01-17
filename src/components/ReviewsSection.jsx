import React, { useEffect, useRef, useState } from 'react';
import './ReviewsSection.css';

const ReviewsSection = () => {
    const [visible, setVisible] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [autoPlay, setAutoPlay] = useState(true);
    const sectionRef = useRef(null);
    const autoPlayTimerRef = useRef(null);

    const reviews = [
        // Все 35 отзывов с 5 звёздами
        {
            text: "Отличное место! Кальян дымный, вкус насыщенный, персонал очень внимательный. Обязательно придем еще!",
            author: "Алексей С.",
            stars: 5
        },
        {
            text: "Очень уютная атмосфера, интерьер просто пушка. Кухня тоже порадовала, особенно креветки!",
            author: "Мария К.",
            stars: 5
        },
        {
            text: "Лучший кальян в городе. Сервис на высоте, ребята знают свое дело. Рекомендую всем любителям дыма.",
            author: "Дмитрий В.",
            stars: 5
        },
        {
            text: "Приятно удивлен ассортиментом чая. Китайский чай здесь заваривают правильно. Идеально под кальян.",
            author: "Евгений П.",
            stars: 5
        },
        {
            text: "Прекрасное заведение с отличным сервисом. Кальян готовят профессионально, вкусы богатые и насыщенные.",
            author: "Ирина Л.",
            stars: 5
        },
        {
            text: "Стильный интерьер, приятная музыка, вежливый персонал. Кальян просто огонь! Будем приходить еще.",
            author: "Сергей М.",
            stars: 5
        },
        {
            text: "Отмечали день рождения, всё прошло на высшем уровне. Кухня вкусная, кальян отличный. Спасибо!",
            author: "Анна Р.",
            stars: 5
        },
        {
            text: "Лучшее место для отдыха с друзьями. Атмосфера расслабляющая, кальян качественный, цены адекватные.",
            author: "Максим Т.",
            stars: 5
        },
        {
            text: "Очень понравилось! Кальян на фрукте - просто бомба. Персонал дружелюбный и профессиональный.",
            author: "Ольга Н.",
            stars: 5
        },
        {
            text: "Заходили случайно, остались в восторге. Кальян дымный, вкус яркий. Обязательно вернемся!",
            author: "Андрей Б.",
            stars: 5
        },
        {
            text: "Отличный выбор табака, мастера своего дела. Кальян держит вкус до конца. Рекомендую!",
            author: "Виктория Г.",
            stars: 5
        },
        {
            text: "Прекрасное место для вечернего отдыха. Интерьер стильный, музыка приятная, кальян на высоте.",
            author: "Роман К.",
            stars: 5
        },
        {
            text: "Были с компанией, всем очень понравилось. Кальян готовят быстро и качественно. Атмосфера супер!",
            author: "Екатерина С.",
            stars: 5
        },
        {
            text: "Один из лучших кальянных в городе. Персонал внимательный, кальян дымный и вкусный. Советую!",
            author: "Павел Ж.",
            stars: 5
        },
        {
            text: "Отличное соотношение цены и качества. Кальян готовят профессионально, вкусы насыщенные.",
            author: "Наталья Д.",
            stars: 5
        },
        {
            text: "Прекрасное место! Уютная обстановка, вкусная кухня, отличный кальян. Всем рекомендую!",
            author: "Игорь Ф.",
            stars: 5
        },
        {
            text: "Заведение на твердую пятерку. Кальян дымный, персонал приветливый, атмосфера расслабляющая.",
            author: "Светлана П.",
            stars: 5
        },
        {
            text: "Очень понравился авторский кальян. Мастера знают толк в своем деле. Обязательно вернемся!",
            author: "Артем З.",
            stars: 5
        },
        {
            text: "Отличное место для встречи с друзьями. Кальян качественный, обслуживание быстрое и приятное.",
            author: "Юлия Х.",
            stars: 5
        },
        {
            text: "Прекрасная атмосфера, стильный интерьер, вкусный кальян. Одно из любимых мест в городе!",
            author: "Константин Ч.",
            stars: 5
        },
        {
            text: "Кальян готовят профессионально, вкусы яркие и насыщенные. Персонал дружелюбный. Рекомендую!",
            author: "Дарья Ш.",
            stars: 5
        },
        {
            text: "Отличное заведение! Кальян дымный, кухня вкусная, обслуживание на высоте. Будем приходить еще!",
            author: "Владимир Ю.",
            stars: 5
        },
        {
            text: "Очень уютное место с приятной атмосферой. Кальян качественный, персонал внимательный. Советую!",
            author: "Татьяна Э.",
            stars: 5
        },
        {
            text: "Прекрасное место для отдыха. Кальян на фрукте просто бомба, вкус держится до конца. Супер!",
            author: "Николай Я.",
            stars: 5
        },
        {
            text: "Одно из лучших заведений в городе. Кальян отличный, атмосфера расслабляющая, цены адекватные.",
            author: "Алина А.",
            stars: 5
        },
        // 10 новых отзывов
        {
            text: "Великолепное место! Кальян готовят мастерски, вкусы насыщенные. Персонал очень приветливый.",
            author: "Григорий Б.",
            stars: 5
        },
        {
            text: "Отличная кальянная! Уютно, стильно, вкусно. Кальян держит вкус от начала до конца. Рекомендую!",
            author: "Марина В.",
            stars: 5
        },
        {
            text: "Прекрасное заведение для отдыха. Кальян качественный, обслуживание быстрое, атмосфера приятная.",
            author: "Олег Г.",
            stars: 5
        },
        {
            text: "Очень понравилось! Кальян дымный и вкусный, персонал профессиональный. Обязательно вернемся!",
            author: "Кристина Д.",
            stars: 5
        },
        {
            text: "Отличное место с прекрасной атмосферой. Кальян готовят на высшем уровне. Всем советую!",
            author: "Антон Е.",
            stars: 5
        },
        {
            text: "Замечательная кальянная! Интерьер стильный, кальян вкусный, персонал внимательный. Супер!",
            author: "Вероника Ж.",
            stars: 5
        },
        {
            text: "Прекрасное место для вечера с друзьями. Кальян отличный, кухня вкусная, обслуживание быстрое.",
            author: "Тимур З.",
            stars: 5
        },
        {
            text: "Очень уютное заведение. Кальян качественный, вкусы насыщенные. Персонал дружелюбный. Рекомендую!",
            author: "Полина И.",
            stars: 5
        },
        {
            text: "Отличная кальянная с приятной атмосферой. Кальян дымный, вкус яркий. Обязательно придем еще!",
            author: "Кирилл К.",
            stars: 5
        },
        {
            text: "Прекрасное место! Кальян готовят профессионально, персонал внимательный. Одно из лучших мест в городе!",
            author: "Диана Л.",
            stars: 5
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setVisible(entry.isIntersecting);
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const nextReview = () => {
        setActiveIndex((prev) => (prev + 1) % reviews.length);
    };

    const prevReview = () => {
        setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    };

    const handleManualNavigation = (direction) => {
        // Stop autoplay
        setAutoPlay(false);

        // Clear existing timer
        if (autoPlayTimerRef.current) {
            clearTimeout(autoPlayTimerRef.current);
        }

        // Navigate
        if (direction === 'next') {
            nextReview();
        } else {
            prevReview();
        }

        // Resume autoplay after 10 seconds
        autoPlayTimerRef.current = setTimeout(() => {
            setAutoPlay(true);
        }, 10000);
    };

    const handleIndicatorClick = (index) => {
        setAutoPlay(false);
        setActiveIndex(index);

        if (autoPlayTimerRef.current) {
            clearTimeout(autoPlayTimerRef.current);
        }

        autoPlayTimerRef.current = setTimeout(() => {
            setAutoPlay(true);
        }, 10000);
    };

    // Auto-scroll when autoPlay is true
    useEffect(() => {
        if (!autoPlay) return;

        const interval = setInterval(nextReview, 5000);
        return () => clearInterval(interval);
    }, [autoPlay]);

    return (
        <section className={`reviews-section ${visible ? 'visible' : ''}`} ref={sectionRef}>
            <div className="section-header anim-item">
                <p className="section-subtitle reviews-main-text">Впечатления гостей, нашедших свое идеальное место для отдыха в самом сердце города.</p>
                <p className="reviews-source anim-title">Отзывы с Яндекс.Карт</p>
            </div>

            <div className="reviews-container anim-content">
                <button className="review-nav prev" onClick={() => handleManualNavigation('prev')}>&#10094;</button>

                <div className="review-card-wrapper">
                    <div className="review-card new-style">
                        <div className="review-quote-icon">"</div>
                        <div className="review-stars-display">
                            {'★'.repeat(reviews[activeIndex].stars)}
                        </div>
                        <p className="review-text-content">{reviews[activeIndex].text}</p>
                        <div className="review-meta">
                            <span className="review-author-name">{reviews[activeIndex].author}</span>
                        </div>
                    </div>
                </div>

                <button className="review-nav next" onClick={() => handleManualNavigation('next')}>&#10095;</button>
            </div>

            <div className="reviews-indicators-compact">
                <button className="indicator-arrow" onClick={() => handleManualNavigation('prev')}>
                    &#10094;
                </button>

                <div className="indicators-wrapper">
                    {reviews.map((_, idx) => {
                        // Logic to show only 5 dots centered around activeIndx
                        const maxDots = 5;
                        const half = Math.floor(maxDots / 2);
                        let start = Math.max(0, activeIndex - half);
                        let end = Math.min(reviews.length, start + maxDots);

                        if (end - start < maxDots) {
                            start = Math.max(0, end - maxDots);
                        }

                        // Render only if within range
                        if (idx >= start && idx < end) {
                            return (
                                <span
                                    key={idx}
                                    className={`indicator ${idx === activeIndex ? 'active' : ''}`}
                                    onClick={() => handleIndicatorClick(idx)}
                                ></span>
                            );
                        }
                        return null;
                    })}
                </div>

                <button className="indicator-arrow" onClick={() => handleManualNavigation('next')}>
                    &#10095;
                </button>
            </div>
        </section>
    );
};

export default ReviewsSection;
