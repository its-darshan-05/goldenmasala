import { useState } from "react";
import axios from "axios";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send email via backend
      await axios.post("http://localhost:5000/send-message", {
        name,
        email,
        message
      });

      // Open WhatsApp with pre-filled message
      const whatsappText = `Hi, my name is ${name}. ${message}`;
      window.open(
        `https://wa.me/919876543210?text=${encodeURIComponent(whatsappText)}`,
        "_blank"
      );

      alert("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    }
  };

  return (
    <div className="flex justify-center p-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-6 rounded-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full"
          required
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 w-full"
          rows="4"
          required
        ></textarea>

        <button
          type="submit"
          className="bg-yellow-500 text-white px-4 py-2 rounded w-full hover:bg-yellow-600"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
