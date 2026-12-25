import { contactPoints } from "@/content/home";
import BulletCheck from "@/components/BulletCheck/BulletCheck";
import "./ContactText.scss";

const ContactText = () => {
  return (
    <article className="contactText">
      <div className="contactText__inner">
        <h2 className="contactText__heading">
          Let's Get To Work
        </h2>

        <p className="contactText__lead">
          No agency bloat or rigid templates—just custom web apps built around how you operate.
        </p>

        <ul className="contactText__bullets">

          {contactPoints.map(({ titleShort, titleFull, description }, idx) => (

            <BulletCheck 
              key={idx}
              headingShort={titleShort}
              headingFull={titleFull}
              blurb={description}
            />

          ))}
        
        </ul>
      </div>
    </article>
  );
};

export default ContactText;