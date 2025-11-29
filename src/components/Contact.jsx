export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>

      <form>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" required />

        <button>Send</button>
      </form>
    </section>
  );
}
