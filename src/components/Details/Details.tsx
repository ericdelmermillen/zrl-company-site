import { type NumberedPageSection } from "@/typing/interfaces";
import Detail from "@/components/Detail/Detail";
import { details } from "@/textCopy/textCopyHome";
import "./Details.scss";

const Details = ({ sectionNumber }: NumberedPageSection) => {
  const sectionClass = sectionNumber % 2 === 0
    ? "details details--even"
    : "details details--odd";
  
  return (
    <section id="details" className={sectionClass}>
      <div className="details__inner">
        <h2 className="details__heading">
          {/* Details */}
          Process
        </h2>
        <p className="details__lead">
          From First Call to Launch, and Beyond.
        </p>

        {details.map(({ heading, lead, img, imgDesc, bullets }, idx) => (
          
          <Detail
            key={idx}
            idx={idx}
            heading={heading}
            lead={lead}
            bullets={bullets}
            img={img}
            imgDesc={imgDesc}
          />

        ))}
        
      </div>
    </section>
  );
};

export default Details;