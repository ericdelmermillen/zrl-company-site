import { solutions } from "@/textCopy/textCopyHome";
import Solution from "@/components/Solution/Solution";
import "./Solutions.scss";
import { NumberedPageSection } from "@/typing/interfaces";

const Solutions = ({ sectionNumber }: NumberedPageSection) => {
  const sectionClass = sectionNumber % 2 === 0
    ? "solutions solutions--even"
    : "solutions solutions--odd";

  return (
    <section id="solutions" className={sectionClass}>
      <div className="solutions__inner">
        <h2 className="solutions__heading">
          Solutions
        </h2>
        <p className="solutions__lead">
          Software Built to Automate, Scale, and Simplify
        </p>

        <div className="solutions__container">

          {solutions.map(({ img, titleShort, titleFull, text, tag, alt }, idx) =>

            <Solution 
              key={idx}
              img={img}
              titleShort={titleShort}
              titleFull={titleFull}
              text={text}
              tag={tag}
              alt={alt}
            />
          )}

        </div>

      </div>
    </section>
  );
};

export default Solutions;