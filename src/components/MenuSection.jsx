import React, { useState, useEffect, useRef } from 'react';
import './MenuSection.css';

const MenuSection = () => {
    const [activeCategory, setActiveCategory] = useState('Всё');
    const [currentPage, setCurrentPage] = useState(1);
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef(null);
    const itemsPerPage = 6;

    const categories = [
        'Всё', 'Кальяны', 'Кухня', 'Пицца', 'Первые Блюда',
        'Роллы', 'Горячие Роллы', 'Десерты', 'Бар',
        'Классический чай', 'Авторский Чай', 'Китайский чай', 'Напитки'
    ];

    const allItems = [
        // Кальяны
        { category: 'Кальяны', name: 'Классический кальян', price: '1 200 ₽' },
        { category: 'Кальяны', name: 'Кальян на фрукте', price: '1 700 ₽' },
        { category: 'Кальяны', name: 'Авторский кальян', price: '2 000 ₽' },

        // Кухня
        { category: 'Кухня', name: 'Сэндвич с курицей и томатами', price: '430 ₽' },
        { category: 'Кухня', name: 'Сэндвич с лососем и творожным сыром', price: '530 ₽' },
        { category: 'Кухня', name: 'Black бургер с картофелем фри', price: '550 ₽' },
        { category: 'Кухня', name: 'Креветки в чесночной глазури с манго соусом', price: '580 ₽' },
        { category: 'Кухня', name: 'Креветки темпура с соусом чили-маракуйя', price: '550 ₽' },
        { category: 'Кухня', name: 'Салат с курицей в тайском стиле', price: '470 ₽' },
        { category: 'Кухня', name: 'Тёплый салат с телятиной', price: '590 ₽' },
        { category: 'Кухня', name: 'Салат с лососем и креветками', price: '630 ₽' },
        { category: 'Кухня', name: 'Паста фетучини в сливочном соусе с курицей', price: '420 ₽' },
        { category: 'Кухня', name: 'Паста тальятелле с креветками', price: '550 ₽' },
        { category: 'Кухня', name: 'Паста фетучини с лососем', price: '510 ₽' },

        // Пицца
        { category: 'Пицца', name: 'Пицца «Цезарь»', price: '650 ₽' },
        { category: 'Пицца', name: 'Пицца с креветками', price: '690 ₽' },
        { category: 'Пицца', name: 'Пицца «4 сыра»', price: '620 ₽' },

        // Первые блюда
        { category: 'Первые Блюда', name: 'Тайский суп в стиле «Том-Ям»', price: '390 ₽' },

        // Роллы
        { category: 'Роллы', name: 'Филадельфия классик', price: '610 ₽' },
        { category: 'Роллы', name: 'Филадельфия с креветкой', price: '650 ₽' },
        { category: 'Роллы', name: 'Калифорния с креветкой темпура', price: '600 ₽' },
        { category: 'Роллы', name: 'Калифорния с лососем', price: '580 ₽' },

        // Горячие роллы
        { category: 'Горячие Роллы', name: 'Горячий ролл Филадельфия', price: '760 ₽' },
        { category: 'Горячие Роллы', name: 'Горячий ролл с лососем', price: '730 ₽' },
        { category: 'Горячие Роллы', name: 'Горячий ролл с креветками', price: '760 ₽' },

        // Десерты
        { category: 'Десерты', name: 'Чизкейк NY', price: '280 ₽' },
        { category: 'Десерты', name: 'Тройной шоколад', price: '300 ₽' },
        { category: 'Десерты', name: 'Сырники со сметаной и ягодным муссом', price: '350 ₽' },

        // Бар
        { category: 'Бар', name: 'Лимонад Крем-сода', price: '370 / 750 ₽' },
        { category: 'Бар', name: 'Лимонад Тропический ананас', price: '370 / 750 ₽' },
        { category: 'Бар', name: 'Лимонад Алоэ-базилик', price: '370 / 750 ₽' },
        { category: 'Бар', name: 'Лимонад Манго-маракуйя', price: '380 / 750 ₽' },
        { category: 'Бар', name: 'Лимонад Клубничный', price: '370 / 750 ₽' },
        { category: 'Бар', name: 'Лимонад Цитрусовый с фейхоа', price: '370 / 750 ₽' },

        // Классический чай
        { category: 'Классический чай', name: 'Ассам', price: '400 / 500 ₽' },
        { category: 'Классический чай', name: 'Черный с чабрецом', price: '400 / 500 ₽' },
        { category: 'Классический чай', name: 'Зеленый с жасмином', price: '450 / 550 ₽' },
        { category: 'Классический чай', name: 'Сенча', price: '400 / 500 ₽' },
        { category: 'Классический чай', name: 'Нахальный фрукт', price: '450 / 550 ₽' },

        // Авторский чай
        { category: 'Авторский Чай', name: 'Малина-мята', price: '650 ₽' },
        { category: 'Авторский Чай', name: 'Маракуйя', price: '600 ₽' },
        { category: 'Авторский Чай', name: 'Облепиха-имбирь', price: '590 ₽' },

        // Китайский чай
        { category: 'Китайский чай', name: 'Пуэр шу', price: '650 ₽' },
        { category: 'Китайский чай', name: 'Пуэр шен', price: '650 ₽' },
        { category: 'Китайский чай', name: 'Улун', price: '600 ₽' },
        { category: 'Китайский чай', name: 'Да хун пао', price: '650 ₽' },

        // Напитки
        { category: 'Напитки', name: 'Кола', price: '250 ₽' },
        { category: 'Напитки', name: 'Ред булл', price: '300 ₽' },
        { category: 'Напитки', name: 'Боржоми', price: '300 ₽' },
        { category: 'Напитки', name: 'Байкал (газ / негаз)', price: '250 ₽' },
    ];

    // Intersection Observer for repeatable animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Toggle visibility based on intersection
                setVisible(entry.isIntersecting);
            },
            { threshold: 0.1 }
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

    // Reset page when category changes
    useEffect(() => {
        setCurrentPage(1);
    }, [activeCategory]);

    const filteredItems = activeCategory === 'Всё'
        ? allItems
        : allItems.filter(item => item.category === activeCategory);

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const scrollTabs = (direction) => {
        const container = document.getElementById('menu-tabs-container');
        if (container) {
            const scrollAmount = 200;
            if (direction === 'left') {
                container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className={`menu-section ${visible ? 'visible' : ''}`} ref={sectionRef}>
            <div className="section-header anim-item">
                <h2 className="menu-title">МЕНЮ</h2>
                <p className="section-subtitle">Уникальная гастрономическая карта, вдохновленная долгими путешествиями Грейсона по всему миру.</p>
            </div>

            <div className="menu-categories-container anim-item" style={{ transitionDelay: '0.3s' }}>
                <button className="scroll-arrow left" onClick={() => scrollTabs('left')}>
                    &#10094;
                </button>

                <div className="menu-categories-wrapper" id="menu-tabs-container">
                    <div className="menu-tabs">
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                className={`menu-tab ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <button className="scroll-arrow right" onClick={() => scrollTabs('right')}>
                    &#10095;
                </button>
            </div>

            <div className="menu-items-grid">
                {currentItems.map((item, index) => (
                    <div
                        key={index}
                        className="menu-card anim-item"
                        style={{ transitionDelay: `${0.5 + index * 0.1}s` }}
                    >
                        <div className="menu-card-content">
                            <span className="menu-item-name">{item.name}</span>
                            <div className="menu-item-separator"></div>
                            <span className="menu-item-price">{item.price}</span>
                        </div>
                    </div>
                ))}
            </div>

            {totalPages > 1 && (
                <div className="pagination anim-item" style={{ transitionDelay: '1.2s' }}>
                    <button
                        className={`page-arrow ${currentPage === 1 ? 'disabled' : ''}`}
                        onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        &#10094;
                    </button>

                    {(() => {
                        const pages = [];
                        const isMobile = window.innerWidth <= 768;

                        if (isMobile && totalPages > 5) {
                            // Mobile: Always show exactly 3 consecutive numbers
                            let startPage, endPage;

                            if (currentPage <= 2) {
                                // At start: 1 2 3 ...
                                startPage = 1;
                                endPage = 3;
                            } else if (currentPage >= totalPages - 1) {
                                // At end: ... 7 8 9
                                startPage = totalPages - 2;
                                endPage = totalPages;
                            } else {
                                // In middle: ... 4 5 6 ...
                                startPage = currentPage - 1;
                                endPage = currentPage + 1;
                            }

                            // Add left ellipsis if needed
                            if (startPage > 1) {
                                pages.push('...');
                            }

                            // Add 3 consecutive numbers
                            for (let i = startPage; i <= endPage; i++) {
                                pages.push(i);
                            }

                            // Add right ellipsis if needed
                            if (endPage < totalPages) {
                                pages.push('...');
                            }
                        } else {
                            // Desktop or <=5 pages: show all or standard logic
                            if (totalPages <= 7) {
                                for (let i = 1; i <= totalPages; i++) pages.push(i);
                            } else {
                                if (currentPage <= 4) {
                                    pages.push(1, 2, 3, 4, 5, '...', totalPages);
                                } else if (currentPage >= totalPages - 3) {
                                    pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
                                } else {
                                    pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
                                }
                            }
                        }

                        return pages.map((page, index) => (
                            page === '...' ? (
                                <span key={`ellipsis-${index}`} className="page-ellipsis">...</span>
                            ) : (
                                <button
                                    key={page}
                                    onClick={() => paginate(page)}
                                    className={`page-link ${currentPage === page ? 'active' : ''}`}
                                >
                                    {page}
                                </button>
                            )
                        ));
                    })()}

                    <button
                        className={`page-arrow ${currentPage === totalPages ? 'disabled' : ''}`}
                        onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        &#10095;
                    </button>
                </div>
            )}
        </section>
    );
};

export default MenuSection;
