
"use client";

import { useState } from "react";

export default function LeadsPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    details: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function submitLead(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("Success! Your inquiry has been received.");
        setForm({
          name: "",
          email: "",
          service: "",
          budget: "",
          details: "",
        });
      } else {
        setMessage(data.message || "Something went wrong.");
      }
    } catch (error) {
      setMessage("Unable to submit. Please try again.");
    }

    setLoading(false);
  }

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#080d19",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      maxWidth: "550px",
      margin: "0 auto",
      background: "#111b2e",
      padding: "30px",
      borderRadius: "16px",
      border: "1px solid #26354d",
    },
    input: {
      width: "100%",
      padding: "13px",
      marginTop: "7px",
      marginBottom: "18px",
      borderRadius: "8px",
      border: "1px solid #34445e",
      background: "#080d19",
      color: "white",
      fontSize: "15px",
    },
    button: {
      width: "100%",
      padding: "15px",
      background: "#2563eb",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <h1>Algo Hive</h1>
        <h2>Let's discuss your project</h2>
        <p style={{ color: "#aab8cc" }}>
          Share your details and our team will get back to you.
        </p>

        <form onSubmit={submitLead}>
          <label>Your Name *</label>
          <input
            style={styles.input}
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Enter your name"
            required
            maxLength={100}
          />

          <label>Email Address *</label>
          <input
            style={styles.input}
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            placeholder="you@example.com"
            required
            maxLength={254}
          />

          <label>What service do you need? *</label>
          <select
            style={styles.input}
            name="service"
            value={form.service}
            onChange={updateField}
            required
          >
            <option value="">Select a service</option>
            <option value="Website Development">Website Development</option>
            <option value="Mobile App Development">Mobile App Development</option>
            <option value="Custom Software">Custom Software</option>
            <option value="Other">Other</option>
          </select>

          <label>Approximate Budget</label>
          <select
            style={styles.input}
            name="budget"
            value={form.budget}
            onChange={updateField}
          >
            <option value="">Select your budget</option>
            <option value="Under $500">Under $500</option>
            <option value="$500-$1000">$500–$1,000</option>
            <option value="$1000-$5000">$1,000–$5,000</option>
            <option value="Above $5000">Above $5,000</option>
            <option value="Not decided">Not decided</option>
          </select>

          <label>Project Details</label>
          <textarea
            style={{
              ...styles.input,
              minHeight: "110px",
              resize: "vertical",
            }}
            name="details"
            value={form.details}
            onChange={updateField}
            placeholder="Tell us about your project..."
            maxLength={2000}
          />

          <button
            type="submit"
            style={styles.button}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Inquiry"}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: "20px", color: "#60a5fa" }}>
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
