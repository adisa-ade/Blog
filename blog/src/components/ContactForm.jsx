import React from "react";
import { MdOutlineMessage, MdSubject } from "react-icons/md";

function ContactForm({ handleSubmit, handleChange, formData }) {
  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Username */}
      <div className="form-control">
        <label className="input validator">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </g>
          </svg>
          <input
            type="text"
            name="name"
            onChange={handleChange}
            value={formData.name}
            required
            placeholder="Username"
            pattern="[A-Za-z][A-Za-z0-9\-]*"
            minLength="3"
            maxLength="30"
            title="Only letters, numbers or dash"
          />
        </label>
        <p className="validator-hint hidden">
          Must be 3 to 30 characters
          <br />
          containing only letters, numbers or dash
        </p>
      </div>

      {/* Email */}
      <div className="form-control">
        <label className="input validator">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          <input
            type="email"
            placeholder="mail@site.com"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        <div className="validator-hint hidden">Enter a valid email address</div>
      </div>
      {/* Subject */}
      <div className="form-control">
        <label className="input validator">
          <MdSubject />
          <input
            type="text"
            placeholder="Subject"
            name="subject"
            minLength="5"
            maxLength="20"
            value={formData.subject}
            onChange={handleChange}
            required  
          />
        </label>
        <div className="validator-hint hidden">Must be at least 5 to 20 characters </div>
      </div>
      {/* Message */}
      <div className="form-control">
        <label className="input validator">
          <MdOutlineMessage />
          <input
            type="text"
            minLength="10"
            name="message"
            maxLength="50"
            value={formData.message}
            placeholder="Message"
            onChange={handleChange}
            required
          />
        </label>
        <div className="validator-hint hidden">
          Must be at least 10 to 50 characters 
        </div>
      </div>
      <div className="form-control mt-6">
        <button type="submit" className="btn btn-primary">
          Send Message
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
