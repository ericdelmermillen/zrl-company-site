import { moreInfoPoints } from "@/textCopy/textCopyHome";
import BulletCheck from "@/components/BulletCheck/BulletCheck";
import "./MoreInfoText.scss";

const MoreInfoText = () => {
  return (
    <article className="moreInfoText">
      <div className="moreInfoText__inner">
        <h2 className="moreInfoText__heading">
          {/* Tell Us What You're Building */}
          {/* Let's Talk About Your Project */}
          Let's Get To Work
        </h2>

        <p className="moreInfoText__lead">
          No agency bloat or rigid templates—just custom web apps built around how you operate.
        </p>

        <ul className="moreInfoText__bullets">

          {moreInfoPoints.map(({ titleShort, titleFull, description }, idx) => (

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

export default MoreInfoText;