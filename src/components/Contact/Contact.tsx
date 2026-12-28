import ContactForm from "@/components/ContactForm/ContactForm";
import ContactText from "@/components/ContactText/ContactText";
import "./Contact.scss";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <ContactText />
        <ContactForm /> 
      </div>
    </section>
  );
};

export default Contact;