import Header from '../components/Header';
import Footer from '../components/Footer';
import './StaticPages2.css';

function Privacy() {
  return (
    <div className="static-page">
      <Header />
      <main className="content privacy-page">
        <h2>Privacy Policy</h2>
        <p>Your privacy is important to us. This privacy policy explains how we collect, use, and protect your information.</p>

        <section className="privacy-section">
          <h3>Information We Collect</h3>
          <p>We collect information to provide better services to our users. The types of information we collect include:</p>
          <ul>
            <li>Personal identification information (Name, Email, etc.)</li>
            <li>Usage data (how you interact with our services)</li>
            <li>Cookies and tracking technologies</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h3>How We Use Your Information</h3>
          <p>We use your information to:</p>
          <ul>
            <li>Improve our services and user experience</li>
            <li>Respond to your inquiries or requests</li>
            <li>Send periodic updates and notifications</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h3>Your Data Protection Rights</h3>
          <p>You have the right to:</p>
          <ul>
            <li>Access, update, or delete your personal information</li>
            <li>Request a copy of the data we store</li>
            <li>Opt out of marketing communications</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h3>Contact Us</h3>
          <p>If you have any questions or concerns about your privacy, feel free to contact us at <strong>support@bloodconnect.org</strong></p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Privacy;
