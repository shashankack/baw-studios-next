import ContactGrid from "@/components/ContactGrid";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="view active">
      <section className="page-head contact-top">
        <div className="wrap">
          <p className="label">Contact:</p>
          <h1 className="page-title">Let’s bring your brand to life.</h1>
        </div>
      </section>
      <ContactGrid />
    </div>
  );
}
