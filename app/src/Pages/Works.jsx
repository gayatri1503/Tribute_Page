import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Works.css';

const Works = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const works = [
    {
      id: 1,
      title: 'Gita Rahasya',
      subtitle: 'गीता रहस्य',
      category: 'books',
      year: '1915',
      description: 'A philosophical masterpiece written during his imprisonment in Mandalay. This work presents Tilak\'s interpretation of the Bhagavad Gita, emphasizing the doctrine of action (Karma Yoga).',
      significance: 'Considered one of the finest commentaries on the Bhagavad Gita, blending philosophy with practical spirituality.',
      image: '📖',
      language: 'Marathi'
    },
    {
      id: 2,
      title: 'Kesari',
      subtitle: 'केसरी',
      category: 'newspapers',
      year: '1881-1920',
      description: 'A Marathi newspaper founded by Tilak that became the voice of Indian nationalism. It fearlessly criticized British policies and awakened political consciousness among Marathis.',
      significance: 'Played a crucial role in India\'s freedom struggle, reaching every corner of Maharashtra and beyond.',
      image: '📰',
      language: 'Marathi'
    },
    {
      id: 3,
      title: 'The Mahratta',
      subtitle: 'द मराठा',
      category: 'newspapers',
      year: '1881-1920',
      description: 'English weekly companion to Kesari, designed to reach a broader audience including educated Indians and sympathetic British officials.',
      significance: 'Extended Tilak\'s influence beyond Maharashtra, contributing to all-India nationalist movement.',
      image: '📃',
      language: 'English'
    },
    {
      id: 4,
      title: 'Orion or The Antiquity of the Vedas',
      subtitle: 'वेदों की प्राचीनता',
      category: 'books',
      year: '1893',
      description: 'A scholarly work that attempts to establish the antiquity of Vedic civilization through astronomical evidence found in ancient Indian texts.',
      significance: 'Pioneering work in archaeoastronomy that challenged Western chronology of Indian history.',
      image: '🌟',
      language: 'English'
    },
    {
      id: 5,
      title: 'The Arctic Home in the Vedas',
      subtitle: 'वेदों में आर्कटिक गृह',
      category: 'books',
      year: '1903',
      description: 'Tilak\'s theory about the Arctic origins of the Aryan race based on Vedic astronomical and geographical references.',
      significance: 'A unique contribution to Indo-Aryan studies that sparked international scholarly debate.',
      image: '🏔️',
      language: 'English'
    },
    {
      id: 6,
      title: 'Shrimad Bhagavadgita Rahasya',
      subtitle: 'श्रीमद्भगवद्गीता रहस्य',
      category: 'books',
      year: '1915',
      description: 'The complete Marathi version of his Gita commentary, expanding on themes of duty, action, and spiritual liberation.',
      significance: 'Made profound philosophical concepts accessible to common people in their native language.',
      image: '📜',
      language: 'Marathi'
    },
    {
      id: 7,
      title: 'Speeches and Writings',
      subtitle: 'भाषणे आणि लेखन',
      category: 'speeches',
      year: '1880-1920',
      description: 'Collection of powerful speeches and articles that inspired generations of freedom fighters and shaped public opinion.',
      significance: 'Documents the evolution of Indian nationalist thought and Tilak\'s role in it.',
      image: '🎤',
      language: 'Marathi & English'
    },
    {
      id: 8,
      title: 'Vedic Chronology',
      subtitle: 'वैदिक कालगणना',
      category: 'research',
      year: '1893-1903',
      description: 'Research papers establishing the antiquity of Vedic civilization through astronomical calculations and textual analysis.',
      significance: 'Challenged European scholars\' dating of Indian civilization and asserted India\'s ancient heritage.',
      image: '📊',
      language: 'English'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Works', icon: '📚' },
    { id: 'books', name: 'Books', icon: '📖' },
    { id: 'newspapers', name: 'Newspapers', icon: '📰' },
    { id: 'speeches', name: 'Speeches', icon: '🎤' },
    { id: 'research', name: 'Research', icon: '🔬' }
  ];

  const filteredWorks = activeCategory === 'all' 
    ? works 
    : works.filter(work => work.category === activeCategory);

  return (
    <div className="works">
      {/* Hero Section */}
      <section className="works-hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">
              Literary <span className="highlight">Legacy</span>
            </h1>
            <p className="hero-subtitle">
              साहित्यिक वारसा
            </p>
            <p className="hero-description">
              Exploring the profound writings and journalistic contributions of Lokmanya Tilak
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="works-intro">
        <div className="container">
          <div className="intro-content">
            <h2>The Pen as a Weapon</h2>
            <p>
              Lokmanya Tilak wielded his pen with the same fervor as any revolutionary wielded his sword. 
              Through his newspapers, books, and speeches, he awakened a nation and challenged an empire. 
              His works span philosophy, astronomy, history, and journalism—each piece a testament to his 
              brilliant intellect and unwavering commitment to Swaraj.
            </p>
            <p>
              From the profound philosophical depths of <em>Gita Rahasya</em> to the fiery editorials in 
              <em>Kesari</em>, Tilak's writings continue to inspire and educate even today.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="category-filter">
        <div className="container">
          <h3>Explore by Category</h3>
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="btn-icon">{category.icon}</span>
                <span className="btn-text">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Works Grid */}
      <section className="works-grid-section">
        <div className="container">
          <div className="works-grid">
            {filteredWorks.map(work => (
              <div key={work.id} className="work-card">
                <div className="card-header">
                  <div className="work-icon">{work.image}</div>
                  <div className="work-meta">
                    <span className="work-year">{work.year}</span>
                    <span className="work-language">{work.language}</span>
                  </div>
                </div>
                
                <div className="card-content">
                  <h3 className="work-title">{work.title}</h3>
                  <p className="work-subtitle">{work.subtitle}</p>
                  <p className="work-description">{work.description}</p>
                  
                  <div className="work-significance">
                    <h4>Historical Significance</h4>
                    <p>{work.significance}</p>
                  </div>
                </div>
                
                <div className="card-footer">
                  <span className={`category-tag ${work.category}`}>
                    {work.category.charAt(0).toUpperCase() + work.category.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Quote */}
      <section className="featured-quote">
        <div className="container">
          <div className="quote-content">
            <blockquote>
              "A good book is the best of friends, the same today and forever. 
              Through my writings, I hope to kindle the flame of patriotism 
              that burns eternal in every Indian heart."
            </blockquote>
            <cite>— Lokmanya Bal Gangadhar Tilak</cite>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="works-impact">
        <div className="container">
          <h2 className="section-title">Lasting Impact</h2>
          <div className="impact-grid">
            <div className="impact-card">
              <div className="impact-icon">🌍</div>
              <h3>Global Recognition</h3>
              <p>
                His works have been translated into multiple languages and continue 
                to be studied by scholars worldwide for their philosophical depth 
                and historical significance.
              </p>
            </div>
            
            <div className="impact-card">
              <div className="impact-icon">🔥</div>
              <h3>Revolutionary Spirit</h3>
              <p>
                The fiery editorials in Kesari inspired countless freedom fighters 
                and played a crucial role in awakening nationalist consciousness 
                across India.
              </p>
            </div>
            
            <div className="impact-card">
              <div className="impact-icon">📚</div>
              <h3>Educational Value</h3>
              <p>
                His scholarly works on Vedic chronology and astronomy challenged 
                Western perceptions of Indian civilization and established India's 
                ancient scientific heritage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="works-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Explore More</h2>
            <p>
              Discover more about the life and philosophy of this remarkable leader
            </p>
            <div className="cta-buttons">
              <Link to="/biography" className="btn-primary">His Life Story</Link>
              <Link to="/quotes" className="btn-secondary">Inspiring Quotes</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Works;