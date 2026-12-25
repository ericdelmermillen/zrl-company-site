import Image from "next/image";
import { type ProcessItemProps } from "@/typing/interfaces";
import BulletCheck from "@/components/BulletCheck/BulletCheck";
import "./ProcessItem.scss";

const ProcessItem = ({
  heading,
  lead,
  bullets,
  img,
  idx,
  imgDesc
}: ProcessItemProps) => {

  const isEven = idx % 2 === 0;

  return (
    <div className={`processItem ${!isEven && "processItem--odd"}`} >

      <div className={`processItem__text ${isEven ? "processItem__text--even" : "processItem__text--odd"}`}>
        <h3 className="processItem__heading">
          {heading}
        </h3>
        <p className="processItem__lead">
          {lead}
        </p>

        <ul className="processItem__points">
          
          {bullets.map(({ headingShort, headingFull, blurb }, idx) => (

            <BulletCheck
              key={idx}
              headingShort={headingShort}
              headingFull={headingFull}
              blurb={blurb}
            />

          ))}

        </ul>
      </div>

      <div className="processItem__cardImage">
        <div className="processItem__imageBox">
          <Image
            className="processItem__image"
            src={img}
            alt={imgDesc}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </div>
  );
};

export default ProcessItem;