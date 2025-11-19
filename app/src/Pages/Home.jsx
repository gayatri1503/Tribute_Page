import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">
              Lokmanya <span className="highlight">Bal Gangadhar Tilak</span>
            </h1>
            <p className="hero-subtitle">
              लोकमान्य बाळ गंगाधर टिळक
            </p>
            <p className="hero-description">
              The Father of Indian Unrest • Pioneer of Swaraj • Champion of Freedom
            </p>
            <div className="hero-quote">
              <blockquote>
                "स्वराज्य हा माझा जन्मसिद्ध हक्क आहे आणि तो मी मिळवणारच"
              </blockquote>
              <p className="quote-translation">"Swaraj is my birthright and I shall have it!"</p>
            </div>
            <Link to="/biography" className="cta-button">
              Explore His Life
            </Link>
          </div>
        </div>
      </section>

      <section className="intro">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-text">
              <h2>The Lion of Maharashtra</h2>
              <p>
                Bal Gangadhar Tilak (1856-1920) was a towering figure in India's freedom struggle. 
                Known as 'Lokmanya' (beloved of the people), he was a fearless journalist, 
                brilliant scholar, and passionate freedom fighter who awakened the nation's 
                consciousness towards independence.
              </p>
              <p>
                His famous declaration "Swaraj is my birthright and I shall have it!" became 
                the war cry of India's independence movement, inspiring generations of freedom fighters.
              </p>
            </div>
            <div className="intro-stats">
              <div className="stat-card">
                <h3>1856 - 1920</h3>
                <p>64 years of dedicated service to the nation</p>
              </div>
              <div className="stat-card">
                <h3>The Kesari</h3>
                <p>Founded the influential newspaper in 1881</p>
              </div>
              <div className="stat-card">
                <h3>Gita Rahasya</h3>
                <p>His masterpiece written in Mandalay prison</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="highlights">
        <div className="container">
          <h2 className="section-title">His Greatest Contributions</h2>
          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="card-icon">📰</div>
              <h3>Journalism & Literature</h3>
              <p>
                Founded 'Kesari' and 'Mahratta' newspapers, using journalism as a powerful 
                weapon against British rule. Wrote extensively in Marathi and English.
              </p>
              <Link to="/works" className="card-link">Learn More</Link>
            </div>
            
            <div className="highlight-card">
              <div className="card-icon">⚖️</div>
              <h3>Legal & Political Activism</h3>
              <p>
                Practiced law and used legal expertise to fight for people's rights. 
                Co-founded the Indian Home Rule League in 1916.
              </p>
              <Link to="/biography" className="card-link">Learn More</Link>
            </div>
            
            <div className="highlight-card">
              <div className="card-icon">🎭</div>
              <h3>Cultural Revival</h3>
              <p>
                Popularized Ganesh Chaturthi and Shivaji Jayanti festivals to unite people 
                and instill pride in Indian culture and heritage.
              </p>
              <Link to="/works" className="card-link">Learn More</Link>
            </div>
            
            <div className="highlight-card">
              <div className="card-icon">📚</div>
              <h3>Education & Philosophy</h3>
              <p>
                Advocated for Indian education system and wrote philosophical works 
                including the famous 'Gita Rahasya' while imprisoned.
              </p>
              <Link to="/quotes" className="card-link">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="call-to-action">
        <div className="container">
          <div className="cta-content">
            <h2>Explore the Legacy</h2>
            <p>
              Dive deeper into the life and works of this remarkable leader who shaped 
              the destiny of modern India.
            </p>
            <div className="cta-buttons">
              <Link to="/biography" className="btn-primary">His Life Story</Link>
              <Link to="/works" className="btn-secondary">His Works</Link>
              <Link to="/quotes" className="btn-secondary">Inspiring Quotes</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;