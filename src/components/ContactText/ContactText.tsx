import { contactHeading, contactLead, contactPoints } from "@/content/home";
import BulletCheck from "@/components/BulletCheck/BulletCheck";
import "./ContactText.scss";

const ContactText = () => {
  return (
    <div className="contactText">
      <div className="contactText__inner">
        <h2 className="contactText__heading">
          {contactHeading}
        </h2>

        <p className="contactText__lead">
          {contactLead}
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
    </div>
  );
};

export default ContactText;