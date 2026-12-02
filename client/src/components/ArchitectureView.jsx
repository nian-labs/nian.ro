import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { architectureOrder, architecturePillars } from '../data/architectureData';
import WireframeWave from './WireframeWave';
import Navbar from './Navbar';
import Footer from './Footer';

const ArchitectureView = () => {
  const { slug } = useParams();
  const data = architecturePillars[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!data) {
    return (
      <>
        <WireframeWave />
        <Navbar />
        <div
          className="page-wrapper"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 'calc(100vh - 100px)',
          }}
        >
          <div className="container text-center">
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#fff' }}>
              Architecture View Not Found
            </h1>
            <p className="description mx-auto" style={{ maxWidth: '520px' }}>
              The requested portfolio section does not exist.
            </p>
            <Link to="/#portfolio" className="btn">
              Back to Portfolio
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <WireframeWave />
      <Navbar />
      <main className="page-wrapper arch-page">
        <div
          className="container arch-container"
          style={{
            '--arch-accent': data.accent,
            '--arch-glow': data.glow,
          }}
        >
          <div className="arch-top-bar">
            <Link to="/#portfolio" className="back-link arch-back-link">
              <ChevronLeft size={16} /> Back to Portfolio
            </Link>

            <div className="arch-switcher" role="navigation" aria-label="Architecture sections">
              {architectureOrder.map((key) => {
                const item = architecturePillars[key];
                const isActive = item.slug === data.slug;
                return (
                  <Link
                    key={item.slug}
                    to={`/architecture/${item.slug}`}
                    className={`arch-switch-btn ${isActive ? 'active' : ''}`}
                    style={
                      isActive
                        ? {
                            borderColor: item.accent,
                            color: '#fff',
                            background: item.glow,
                          }
                        : undefined
                    }
                  >
                    <i className={item.icon} aria-hidden="true" />
                    <span>{item.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <motion.section
            key={data.slug}
            className="glass-panel arch-hero"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ borderColor: data.glow }}
          >
            <div
              className="arch-hero-glow"
              style={{
                background: `radial-gradient(circle, ${data.glow} 0%, transparent 70%)`,
              }}
            />

            <div className="arch-hero-top">
              <div
                className="arch-hero-icon"
                style={{
                  color: data.accent,
                  borderColor: data.glow,
                  background: data.glow,
                }}
              >
                <i className={data.icon} aria-hidden="true" />
              </div>

              <div className="arch-hero-headings">
                <span
                  className="arch-badge"
                  style={{
                    color: data.accent,
                    borderColor: data.glow,
                    background: data.glow,
                  }}
                >
                  {data.badge}
                </span>
                <h1 className="arch-title">{data.title}</h1>
                <p className="arch-subtitle">{data.subtitle}</p>
              </div>
            </div>

            <p className="arch-overview">{data.overview}</p>

            <div className="arch-metrics-grid">
              {data.metrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  className="arch-metric-card"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="arch-metric-value" style={{ color: data.accent }}>
                    {metric.value}
                  </div>
                  <div className="arch-metric-label">{metric.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            key={`${data.slug}-flow`}
            className="glass-panel arch-section-panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="arch-section-heading">
              <span className="arch-heading-dot" style={{ background: data.accent }} />
              {data.flowTitle}
            </h2>

            <div className="arch-timeline">
              <div className="arch-timeline-rail" aria-hidden="true">
                <span className="arch-timeline-pulse" />
              </div>

              {data.flowSteps.map((node, index) => (
                <motion.div
                  key={node.step}
                  className="arch-timeline-item"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div
                    className="arch-timeline-node"
                    style={{
                      color: data.accent,
                      borderColor: data.accent,
                      boxShadow: `0 0 18px ${data.glow}`,
                    }}
                  >
                    {node.step}
                  </div>
                  <div className="arch-timeline-card">
                    <h3 className="arch-timeline-title">{node.title}</h3>
                    <p className="arch-timeline-detail">{node.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            key={`${data.slug}-pillars`}
            className="arch-pillars-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {data.pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                className="glass-panel arch-pillar-card"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <div className="arch-pillar-header">
                  <span
                    className="arch-pillar-icon"
                    style={{ color: data.accent, background: data.glow }}
                  >
                    <i className={pillar.icon} aria-hidden="true" />
                  </span>
                  <h3 className="arch-pillar-title">{pillar.title}</h3>
                </div>
                <p className="arch-pillar-desc">{pillar.description}</p>
              </motion.div>
            ))}
          </motion.section>

          <motion.section
            key={`${data.slug}-stack`}
            className="glass-panel arch-section-panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="arch-section-heading">
              <span className="arch-heading-dot" style={{ background: data.accent }} />
              Core Stack & Tooling
            </h2>

            <div className="arch-stack-list">
              {data.stack.map((tech) => (
                <span key={tech} className="arch-stack-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="arch-cta-row">
              <Link to="/#portfolio" className="btn">
                Back to Portfolio
              </Link>
              <Link
                to="/#contact"
                className="btn arch-cta-primary"
                style={{ borderColor: data.accent, color: '#fff' }}
              >
                Get in Touch
              </Link>
            </div>
          </motion.section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ArchitectureView;
