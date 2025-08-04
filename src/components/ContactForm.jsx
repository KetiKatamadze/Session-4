import "./../components/contactForm.css";
import { useState } from "react";

function ContactForm() {
  const initialFormState = {
    fullName: "",
    email: "",
    subject: "",
    message: "",
    agree: false,
    contactMethod: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.subject || !formData.message || !formData.contactMethod || !formData.agree) {
      setModalMessage("Please fill in all fields and agree to the terms.");
      setShowModal(true);
      return;
    }

    setModalMessage("Form submitted successfully!");
    setShowModal(true);

    console.log("Submitted:", formData);
    setFormData(initialFormState);
  };

  const closeModal = () => {
    setShowModal(false);
  };
  const maxLength = 200;

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>Contact Us</h2>
        <input
          type="text"
          placeholder="Full Name"
          name="fullName"
          onChange={handleChange}
          value={formData.fullName}
        />
        <input
          type="text"
          placeholder="Email Adress"
          name="email"
          onChange={handleChange}
          value={formData.email}
        />
        <input
          type="text"
          placeholder="Subject"
          name="subject"
          onChange={handleChange}
          value={formData.subject}
        />
        <textarea
          type="text"
          placeholder="Message"
          name="message"
          onChange={handleChange}
          maxLength={200}
          value={formData.message}
        ></textarea>
        <p>
          Characters: {formData.message.length}/{maxLength}
        </p>
        <label>
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={(e) =>
              setFormData({
                ...formData,
                agree: e.target.checked,
              })
            }
          />
          I agree to the terms and conditions
        </label>
        <div className="contact-method">
          <p>Preferred contact method:</p>

          <label>
            <input
              type="radio"
              name="contactMethod"
              value="Email"
              checked={formData.contactMethod === "Email"}
              onChange={handleChange}
            />
            Email
          </label>

          <label>
            <input
              type="radio"
              name="contactMethod"
              value="Phone"
              checked={formData.contactMethod === "Phone"}
              onChange={handleChange}
            />
            Phone
          </label>

          <label>
            <input
              type="radio"
              name="contactMethod"
              value="No Preference"
              checked={formData.contactMethod === "No Preference"}
              onChange={handleChange}
            />
            No Preference
          </label>
        </div>

        <button type="submit">Submit</button>
      </form>

      <div className="info-box">
        <h3>User Info</h3>
        <p>
          Full Name: <span style={{ color: "red" }}>{formData.fullName}</span>
        </p>

        <p>
          Email Adress: <span style={{ color: "red" }}>{formData.email}</span>
        </p>
        <p>
          Subject: <span style={{ color: "red" }}>{formData.subject}</span>
        </p>
        <p>
          Message: <span style={{ color: "red" }}>{formData.message}</span>
        </p>
      </div>
      
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <p>{modalMessage}</p>
            <button onClick={closeModal}>OK</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
