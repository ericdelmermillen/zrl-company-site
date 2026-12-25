import { type NumberedPageSection } from "@/typing/interfaces";
import ContactForm from "../ContactForm/ContactForm";
import ContactText from "@/components/ContactText/ContactText";
import "./Contact.scss";

const Contact = ({ sectionNumber }: NumberedPageSection) => {
  const sectionClass = sectionNumber % 2 === 0
    ? "contact contact--even"
    : "contact contact--odd";

  return (
    <section id="contact" className={sectionClass}>
      <div className="contact__inner">
        <ContactText />
        <ContactForm /> 
      </div>
    </section>
  );
};

export default Contact;