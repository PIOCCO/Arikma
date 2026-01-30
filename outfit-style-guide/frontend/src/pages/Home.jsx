import React from 'react';
import Button from '../components/common/Button';
import './Home.css';

const Home = () => {
    return (
        <main className="home">
            <section className="hero">
                <div className="hero-container">
                    {/* Left Content */}
                    <div className="hero-content">
                        <h1 className="hero-title animate-fade-in-up">
                            Discover Your<br />Perfect Style
                        </h1>

                        <p className="hero-subtitle animate-fade-in-up delay-100">
                            Curated Outfit Inspiration,<br />
                            Tailored to Your<br />
                            Unique Style.
                        </p>

                        <p className="hero-description animate-fade-in-up delay-200">
                            Discover trending looks and timeless classics,<br />
                            expertly curated to elevate your wardrobe,<br />
                            and help you express yourself.
                        </p>

                        <Button
                            variant="primary"
                            size="large"
                            className="hero-cta animate-fade-in-up delay-300"
                        >
                            Explore Now
                        </Button>
                    </div>

                    {/* Right Visual */}
                    <div className="hero-visual">
                        {/* Decorative Shapes */}
                        <div className="shape shape-1 animate-fade-in-right delay-100"></div>
                        <div className="shape shape-2 animate-fade-in-right delay-200"></div>
                        <div className="shape shape-3 animate-fade-in-right delay-300"></div>

                        {/* Model Image */}
                        <div className="hero-image-container animate-scale-in delay-200">
                            <img
                                src="/assets/hero-model.jpg"
                                alt="Elegant fashion model in beige neutral outfit"
                                className="hero-image"
                            />

                            {/* Close button (decorative) */}
                            <button className="close-btn" aria-label="Close">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>

                            {/* Vertical Text */}
                            <div className="vertical-text">
                                <span>Always a</span>
                                <span>Queen</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
