import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Experience from './Experience';
import Portfolio from './Portfolio';
import Solutions from './Solutions';
import LatestArticles from './LatestArticles';
import Contact from './Contact';
import Footer from './Footer';
import WireframeWave from './WireframeWave';

const Home = () => {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;
        const targetId = location.hash.slice(1);
        if (targetId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const timer = setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return () => clearTimeout(timer);
    }, [location.hash]);

    return (
        <>
            <WireframeWave />
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Portfolio />
            <Solutions />
            <LatestArticles />
            <Contact />
            <Footer />
        </>
    );
};

export default Home;
