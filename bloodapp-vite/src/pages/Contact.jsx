import Header from '../components/Header';
import Footer from '../components/Footer';
import './StaticPages1.css';

function Contact() {
  return (
    <div className="static-page">
      <Header />
      <main className="content contact-page">
        <h2>Contact Us</h2>
        <p>We'd love to hear from you! Reach out using any of the methods below.</p>

        <div className="contact-info">
          <p><strong>Email:</strong> support@bloodconnect.org</p>
          <p><strong>Phone:</strong> +91 7075990822</p>
          <p><strong>Address:</strong> Blood Connect HQ, Sector 5, Vijayawada, India</p>
        </div>

        <form className="contact-form">
          <h3>Send a Message</h3>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Submit</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}

export default Contact;
