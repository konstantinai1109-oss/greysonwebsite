import React from 'react';
import './ContactsSection.css';

const ContactsSection = () => {
    return (
        <section className="contacts-section" id="contacts">
            <div className="section-header">
                <h2 className="contacts-title">КОНТАКТЫ</h2>
                <p className="section-subtitle">Тихая и спокойная локация в центре города, где Грейсон решил открыть свои двери.</p>
            </div>

            <div className="contacts-content">
                <div className="contacts-info">
                    <div className="contact-block">
                        <span className="contact-label">АДРЕС</span>
                        <span className="contact-value">г. Новороссийск, ул. Свердлова, 35</span>
                    </div>

                    <div className="contact-block">
                        <span className="contact-label">ТЕЛЕФОН</span>
                        <a href="tel:+79883335876" className="contact-value contact-link">+7 (988) 333-58-76</a>
                    </div>

                    <div className="contact-block">
                        <span className="contact-label">РЕЖИМ РАБОТЫ</span>
                        <span className="contact-value">
                            Пн-чт - 12:00–02:00<br />
                            Пт-вс - 14:00–02:00
                        </span>
                    </div>

                    <div className="social-buttons">
                        <a href="tel:+79883335876" className="social-btn">ТЕЛЕФОН</a>
                        <a href="https://instagram.com/grayson.lounge" target="_blank" rel="noopener noreferrer" className="social-btn">INSTAGRAM</a>
                        <a href="https://wa.me/79883335876" target="_blank" rel="noopener noreferrer" className="social-btn">WHATSAPP</a>
                        <a href="https://vk.com/grayson.lounge" target="_blank" rel="noopener noreferrer" className="social-btn">ВК</a>
                    </div>
                </div>

                <div className="map-wrapper">
                    <iframe
                        src="https://yandex.ru/map-widget/v1/?ll=37.783950%2C44.705349&z=17&l=map&mode=search&oid=73966097892&ol=biz"
                        allowFullScreen={true}
                        title="Карта"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default ContactsSection;
