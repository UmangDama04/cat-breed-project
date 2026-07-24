import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error on edit
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message content cannot be empty';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
    } else {
      setErrors({});
      setSubmitted(true);
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: '',
      });
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '850px' }}>
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="fw-extrabold text-dark mb-1">
          <i className="bi bi-envelope-paper text-orange me-2"></i> Contact Developer
        </h2>
        <p className="text-muted">
          Have feedback or questions about the Cat Breed Explorer micro-project? Send a message below.
        </p>
      </div>

      <div className="bento-card bg-white border p-4 p-md-5">
        {submitted && (
          <div className="alert alert-success border-0 bg-success-subtle text-success p-3 rounded-4 mb-4 d-flex align-items-center gap-3">
            <i className="bi bi-check-circle-fill fs-3 text-success"></i>
            <div>
              <h6 className="fw-bold mb-1">Message Sent Successfully!</h6>
              <p className="small mb-0">
                Thank you for reaching out. Your message has been received (simulated frontend submission).
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Name */}
            <div className="col-md-6">
              <label htmlFor="nameInput" className="form-label small fw-semibold text-dark">
                Your Full Name <span className="text-danger">*</span>
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-person text-muted"></i>
                </span>
                <input
                  type="text"
                  id="nameInput"
                  name="name"
                  className={`form-control border-start-0 py-2 shadow-none ${
                    errors.name ? 'is-invalid' : ''
                  }`}
                  placeholder="e.g. Alex Johnson"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label htmlFor="emailInput" className="form-label small fw-semibold text-dark">
                Email Address <span className="text-danger">*</span>
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-envelope text-muted"></i>
                </span>
                <input
                  type="email"
                  id="emailInput"
                  name="email"
                  className={`form-control border-start-0 py-2 shadow-none ${
                    errors.email ? 'is-invalid' : ''
                  }`}
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>

            {/* Subject */}
            <div className="col-12">
              <label htmlFor="subjectInput" className="form-label small fw-semibold text-dark">
                Subject
              </label>
              <select
                id="subjectInput"
                name="subject"
                className="form-select py-2 shadow-none"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Data Suggestion">Data / Feature Suggestion</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Student Project Feedback">Student Project Feedback</option>
              </select>
            </div>

            {/* Message */}
            <div className="col-12">
              <label htmlFor="messageInput" className="form-label small fw-semibold text-dark">
                Message <span className="text-danger">*</span>
              </label>
              <textarea
                id="messageInput"
                name="message"
                rows="5"
                className={`form-control p-3 shadow-none ${
                  errors.message ? 'is-invalid' : ''
                }`}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              {errors.message && <div className="invalid-feedback">{errors.message}</div>}
            </div>

            {/* Submit Button */}
            <div className="col-12 text-end pt-2">
              <button type="submit" className="btn btn-primary-custom px-4 py-2.5">
                <i className="bi bi-send me-2"></i> Send Message
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
