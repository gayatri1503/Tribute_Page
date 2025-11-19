import React, { useState } from 'react';
import '../styles/Quotes.css';

const Quotes = () => {
  const [activeCategory, setActiveCategory] = useState('freedom');

  const quoteCategories = {
    freedom: [
      {
        quote: "स्वराज्य हा माझा जन्मसिद्ध हक्क आहे आणि तो मी मिळवणारच",
        translation: "Swaraj is my birthright and I shall have it!",
        context: "This became the war cry of India's independence movement, inspiring millions to join the freedom struggle."
      },
      {
        quote: "Freedom is my birthright. No one can take it away from me unless I surrender it myself.",
        context: "Emphasizing that true freedom comes from within and cannot be granted by others."
      },
      {
        quote: "The true Swaraj will come not by the acquisition of authority by a few, but by the acquisition of capacity by all to resist authority when it is abused.",
        context: "Defining true self-rule as empowerment of all people, not just political leaders."
      },
      {
        quote: "If we trace the history of any nation backwards into the past, we come to the period of its youth when it shows the greatest vitality and enterprise.",
        context: "Encouraging Indians to look back at their glorious past for inspiration and strength."
      }
    ],
    philosophy: [
      {
        quote: "Religion and practical life are not different. To take sannyasa [renunciation] is not to abandon life. The real spirit is to make the country your family instead of working only for your own.",
        context: "From Gita Rahasya, emphasizing karma yoga and service to nation as spiritual practice."
      },
      {
        quote: "The Bhagavad Gita is a gospel of non-cooperation between the forces of light and those of darkness.",
        context: "His interpretation that justified resistance against unjust rule as religious duty."
      },
      {
        quote: "Man is not infallible - he is only infallible in so far as he is true to his own nature and consistent with his own character.",
        context: "On human nature and the importance of being true to one's principles."
      },
      {
        quote: "The attempt to interpret the Bhagavad Gita as a gospel of non-violence is a complete misunderstanding.",
        context: "Challenging passive interpretations of Hindu philosophy, advocating for righteous action."
      }
    ],
    education: [
      {
        quote: "Every Hindustan student should learn Sanskrit, as it is the source of all knowledge and the foundation of our culture.",
        context: "Emphasizing the importance of Sanskrit and Indian knowledge systems in education."
      },
      {
        quote: "The system of education in our country should be reorganized on national lines so that it may produce not clerks and translators but men of character and capacity.",
        context: "Criticizing British education system and advocating for education that builds character."
      },
      {
        quote: "Knowledge without character is dangerous, and character without knowledge is ineffective.",
        context: "On the balance needed between learning and moral development."
      },
      {
        quote: "Education is the manifestation of the perfection already in man.",
        context: "Believing that education should bring out the inherent goodness and potential in every person."
      }
    ],
    nationalism: [
      {
        quote: "The Vedas are the creation of the Aryan mind, and the Aryan mind is the Hindu mind.",
        context: "Connecting ancient Indian wisdom with contemporary national identity."
      },
      {
        quote: "We must have a confederation of all Hindu organizations in the country so that we can have the strength and unity that is needed.",
        context: "On the need for unity among different groups for national strength."
      },
      {
        quote: "Our land is sacred, our people are great, and our culture is eternal. We need to reclaim our rightful place in the world.",
        context: "Inspiring pride in Indian heritage and confidence in the nation's destiny."
      },
      {
        quote: "A nation that does not honor its past cannot build its future.",
        context: "Emphasizing the importance of understanding and respecting historical heritage."
      }
    ],
    justice: [
      {
        quote: "Justice delayed is justice denied.",
        context: "On the importance of timely justice, applicable to both legal and political contexts."
      },
      {
        quote: "No personal consideration should come in the way of performing one's duty.",
        context: "On the supremacy of duty over personal interests, a theme from his Gita interpretation."
      },
      {
        quote: "If we do not protest against a wrong, we become partners in the guilt of the wrongdoer.",
        context: "Justifying active resistance against injustice as moral obligation."
      },
      {
        quote: "The law has no meaning if it is not backed by justice, and justice has no power if it is not supported by the people.",
        context: "On the relationship between law, justice, and popular support."
      }
    ]
  };

  return (
    <div className="quotes">
      <div className="container">
        <header className="quotes-header">
          <h1>Inspiring Quotes</h1>
          <p>Timeless wisdom from Lokmanya Tilak that continues to inspire generations</p>
        </header>

        <div className="quote-categories">
          <button 
            className={activeCategory === 'freedom' ? 'category-btn active' : 'category-btn'}
            onClick={() => setActiveCategory('freedom')}
          >
            Freedom & Swaraj
          </button>
          <button 
            className={activeCategory === 'philosophy' ? 'category-btn active' : 'category-btn'}
            onClick={() => setActiveCategory('philosophy')}
          >
            Philosophy & Religion
          </button>
          <button 
            className={activeCategory === 'education' ? 'category-btn active' : 'category-btn'}
            onClick={() => setActiveCategory('education')}
          >
            Education & Knowledge
          </button>
          <button 
            className={activeCategory === 'nationalism' ? 'category-btn active' : 'category-btn'}
            onClick={() => setActiveCategory('nationalism')}
          >
            Nationalism & Culture
          </button>
          <button 
            className={activeCategory === 'justice' ? 'category-btn active' : 'category-btn'}
            onClick={() => setActiveCategory('justice')}
          >
            Justice & Duty
          </button>
        </div>

        <div className="quotes-grid">
          {quoteCategories[activeCategory].map((item, index) => (
            <div key={index} className="quote-card">
              <div className="quote-content">
                <blockquote className="quote-text">
                  "{item.quote}"
                </blockquote>
                {item.translation && (
                  <p className="quote-translation">"{item.translation}"</p>
                )}
              </div>
              <div className="quote-context">
                <p>{item.context}</p>
              </div>
              <div className="quote-attribution">
                — Lokmanya Bal Gangadhar Tilak
              </div>
            </div>
          ))}
        </div>

        <section className="famous-quote-spotlight">
          <div className="spotlight-content">
            <h2>The Most Famous Declaration</h2>
            <div className="main-quote">
              <blockquote className="main-quote-text">
                "स्वराज्य हा माझा जन्मसिद्ध हक्क आहे आणि तो मी मिळवणारच"
              </blockquote>
              <p className="main-quote-translation">
                "Swaraj is my birthright and I shall have it!"
              </p>
            </div>
            <div className="quote-impact">
              <h3>Impact of This Declaration</h3>
              <div className="impact-points">
                <div className="impact-point">
                  <span className="point-number">1</span>
                  <div className="point-content">
                    <h4>Revolutionary Mindset</h4>
                    <p>Transformed the freedom struggle from a request for concessions to a demand for birthright</p>
                  </div>
                </div>
                <div className="impact-point">
                  <span className="point-number">2</span>
                  <div className="point-content">
                    <h4>Mass Awakening</h4>
                    <p>Became the rallying cry that united millions of Indians across regions and communities</p>
                  </div>
                </div>
                <div className="impact-point">
                  <span className="point-number">3</span>
                  <div className="point-content">
                    <h4>Lasting Legacy</h4>
                    <p>Continues to inspire freedom movements and democratic aspirations worldwide</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quotes-in-marathi">
          <h2>Original Marathi Wisdom</h2>
          <div className="marathi-quotes">
            <div className="marathi-quote-card">
              <p className="marathi-text">"धर्म आणि राजकारण वेगळे नाहीत"</p>
              <p className="english-translation">"Religion and politics are not separate"</p>
              <p className="context">Emphasizing the interconnectedness of spiritual and political life</p>
            </div>
            <div className="marathi-quote-card">
              <p className="marathi-text">"आपली संस्कृती आपली शक्ती"</p>
              <p className="english-translation">"Our culture is our strength"</p>
              <p className="context">Foundation of his cultural nationalism philosophy</p>
            </div>
            <div className="marathi-quote-card">
              <p className="marathi-text">"कर्म हेच जीवन"</p>
              <p className="english-translation">"Action is life itself"</p>
              <p className="context">From his interpretation of Karma Yoga in the Bhagavad Gita</p>
            </div>
          </div>
        </section>

        <section className="modern-relevance">
          <h2>Relevance Today</h2>
          <div className="relevance-content">
            <p>
              Lokmanya Tilak's words continue to resonate in the 21st century. His emphasis on 
              self-reliance, cultural pride, active citizenship, and fearless pursuit of justice 
              remains as relevant today as it was over a century ago.
            </p>
            <div className="modern-applications">
              <div className="application-card">
                <h3>🗳️ Democratic Participation</h3>
                <p>His call for active citizenship inspires modern democratic participation and civic engagement</p>
              </div>
              <div className="application-card">
                <h3>🌍 Global Justice</h3>
                <p>His philosophy of resistance against injustice guides human rights movements worldwide</p>
              </div>
              <div className="application-card">
                <h3>📚 Educational Reform</h3>
                <p>His vision of character-based education influences modern educational philosophy</p>
              </div>
              <div className="application-card">
                <h3>🏛️ Cultural Identity</h3>
                <p>His balanced approach to tradition and progress guides discussions on cultural preservation</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Quotes;