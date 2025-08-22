import React, { useState } from 'react';
import axios from 'axios';  // Make sure to install axios
import Header from '../Component/Header';
import Footer from '../Component/Footer';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');  // For success or error status

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic form validation
    if (!name || !email || !subject || !message) {
      setStatus('Please fill in all fields!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/contact/', {
        name,
        email,
        subject,
        message,
      });

      if (response.status === 200) {
        alert('Message sent successfully!');
        // Optionally, clear form
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch (error) {
      console.error(error);
      alert('There was an error sending your message. Please try again.');
    }
  };

  return (
    <>
      <Header />
      <div className="hero-wrap js-fullheight" style={{ backgroundImage: 'url(images/Navratri.jpg)' }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text js-fullheight align-items-center justify-content-center" data-scrollax-parent="true">
            <div className="col-md-9 ftco-animate text-center" data-scrollax="properties: { translateY: '70%' }">
              <p className="breadcrumbs" data-scrollax="properties: { translateY: '30%', opacity: 1.6 }">
                <span className="mr-2"><a href="index.html">Home</a></span> <span>Contact</span>
              </p>
              <h1 className="mb-3 bread" data-scrollax="properties: { translateY: '30%', opacity: 1.6 }">Contact Us</h1>
            </div>
          </div>
        </div>
      </div>

      <section className="ftco-section contact-section ftco-degree-bg">
        <div className="" style={{ width: "70vw", margin: "auto" }}>
          <div className="row mb-5 contact-info">
            <div className="col-md-12 mb-4">
              <h2 className="h4">Contact Information</h2>
            </div>
            <div className="col-md-3">
              <p><span>Address:</span> 104 Pandurang Society, Malpur Road, Ahmedabad</p>
            </div>
            <div className="col-md-3">
              <p><span>Phone:</span> <a href="tel://1234567920">+91 9428481300</a></p>
            </div>
            <div className="col-md-3">
              <p><span>Email:</span> <a href="mailto:info@yoursite.com">info@smitsathvara.com</a></p>
            </div>
            <div className="col-md-3">
              <p><span>Website:</span> <a href="/">yoursite.com</a></p>
            </div>
          </div>

          <div className="row block-9">
            <div className="col-md-6 pr-md-5">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name=""
                    id=""
                    cols="30"
                    rows="7"
                    className="form-control"
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>
                <div className="form-group">
                  <input type="submit" value="Send Message" className="btn btn-primary py-3 px-5" />
                </div>
              </form>

              {/* Display status message */}
              {status && <div className="status-message">{status}</div>}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
