import React, { useState } from "react";
import ContactForm from "../components/ContactForm";
import { Link } from "@tanstack/react-router"; 
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { MdLocationOn } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { ImFacebook } from "react-icons/im";
import { BsArrowThroughHeartFill } from "react-icons/bs";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();        
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <div className="hero py-20 bg-black text-white">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold">Get in Touch</h1>
            <p className="py-6 text-lg">
              Have a question or want to work together? We'd love to hear from
              you.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Send us a Message</h2>          
              {submitted && (
                <div className="alert alert-success text-white mb-4">
                <BsArrowThroughHeartFill size={20}/>
                  <span>
                    Thank you! Your message has been sent successfully.
                  </span>
                </div>
              )}

            <ContactForm handleSubmit={handleSubmit} formData={formData} handleChange={handleChange}/>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl mb-4">
                  Contact Information
                </h2>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-white p-3 rounded-lg">
                      <MdEmail size={25} />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-base-content/70">
                        authentic@yourblog.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-secondary text-white p-3 rounded-lg">
                      <FaPhone size={25} />
                    </div>
                    <div>
                      <h3 className="font-semibold">Phone</h3>
                      <p className="text-base-content/70">+23400000</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-accent text-white p-3 rounded-lg">
                      <MdLocationOn size={25} />
                    </div>
                    <div>
                      <h3 className="font-semibold">Location</h3>
                      <p className="text-base-content/70">
                        123 Authentic ST, Lagos.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title text-2xl mb-4">Follow Us</h2>
                <p className="text-base-content/70 mb-4">
                  Stay connected with us on social media for the latest updates
                  and content.
                </p>
                <div className="flex gap-4">
                  <Link>
                  <FaXTwitter size={25} />
                  </Link>
                  <FaYoutube size={25} />
                  <ImFacebook size={25} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
