import { useState } from 'react';
import './index.css';

function App() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <button className="btn" onClick={() => window.open('https://rzp.io/rzp/ozfl0KFM', '_blank')}>
            Buy Now &nbsp;&rarr;
          </button>
        </div>
      </section>

      {/* Brief Section */}
      <section className="brief">
        <div className="container">
          <h2 className="section-title">The Story</h2>
          <div className="brief-content">
            <p>
              When humanity discovers that diamonds rain deep within Neptune’s violent storms, one billionaire sees an opportunity to secure a legacy greater than any fortune on Earth. A mission is launched to explore the distant planet, bringing together a team of the world’s finest scientists, engineers, and explorers.
            </p>
            <p>
              But Neptune is not what anyone expected. Amid the crushing pressure, endless storms, and a phenomenon no one can explain, two explorers are pulled deeper into the planet than any human has ever gone.
            </p>
            <p>
              What they find inside challenges everything humanity believes about life, knowledge, and the universe itself. As centuries pass on Earth and their survival hangs by the thinnest thread, the two must rely on the only thing stronger than ambition, wealth, or discovery. Each other.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews">
        <div className="container">
          <h2 className="section-title">Praise from Readers</h2>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p className="review-text">
                "As a space fan, this book made me live on Neptune. Wow, we gotta tell NASA there is a chance!"
              </p>
              <p className="reviewer">— Nadhiya, Science Educator</p>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p className="review-text">
                "An absolute page-turner! The author's vivid descriptions truly made me feel like I was living on Neptune, caught within its majestic, diamond-streaked storms."
              </p>
              <p className="reviewer">— Ashoka, Sci-Fi Author</p>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p className="review-text">
                "The concept of diamond rain combined with a profound exploration of human connection makes this an unforgettable masterpiece."
              </p>
              <p className="reviewer">— Selvakumar, AI Engineer</p>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p className="review-text">
                "A breathtaking journey into the unknown. The world-building is spectacular, but it's the deeply emotional core that kept me turning pages until dawn."
              </p>
              <p className="reviewer">— Sarah, Astrophysicist</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-links">
            <button onClick={() => setIsPrivacyModalOpen(true)}>Privacy Policy</button>
          </div>
          <p className="copyright">&copy; {new Date().getFullYear()} The Lovers of Neptune. All rights reserved.</p>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      <div className={`modal-overlay ${isPrivacyModalOpen ? 'active' : ''}`} onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) setIsPrivacyModalOpen(false);
      }}>
        <div className="modal-content">
          <button className="close-modal" onClick={() => setIsPrivacyModalOpen(false)}>&times;</button>
          <h3>Privacy Policy</h3>
          <p>
            This Privacy Policy explains how we collect, use, and protect your personal information when you visit "The Lovers of Neptune" landing page and interact with our web assets.
          </p>
          <p>
            <strong>Information We Collect:</strong> We do not actively collect any personally identifiable information unless you voluntarily submit it via a purchase link, contact form, or newsletter signup. Third-party payment processors handle all financial transactions securely.
          </p>
          <p>
            <strong>Cookies and Analytics:</strong> We may use essential cookies to ensure the basic functioning of this website. We also may use analytics services to understand how visitors interact with our page, which helps us improve the user experience.
          </p>
          <p>
            <strong>Data Security:</strong> We prioritize the security of your data and take reasonable steps to protect it. However, no method of transmission over the Internet is 100% secure.
          </p>
          <p>
            For any questions or concerns regarding this policy, please reach out to our support team.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
