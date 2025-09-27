import { useRef } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "your_service_id",      // Replace with your EmailJS service ID
        "your_template_id",     // Replace with your template ID
        form.current,
        "your_user_id"          // Replace with your public key
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message, try again later.");
        }
      );
  };

  return (
    <section id="contact" className="py-16 bg-base-200">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">Contact Me</h2>
        <p className="text-gray-600 mb-8">
          Feel free to reach out using the form below or directly at:
        </p>
        <p className="font-semibold text-gray-800">
          Email: <a href="mailto:isaifur550@gmail.com" className="text-blue-600">isaifur550@gmail.com</a>
        </p>
        <p className="font-semibold text-gray-800">
          Phone: <a href="tel:+8801601429026" className="text-blue-600">+8801601429026</a>
        </p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="max-w-lg mx-auto mt-8 card bg-base-100 shadow-xl p-6 space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="input input-bordered w-full"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="input input-bordered w-full"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            className="textarea textarea-bordered w-full"
            required
          ></textarea>
          <button type="submit" className="btn btn-primary w-full">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
