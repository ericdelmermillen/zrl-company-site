import { solutions } from "@/textCopy/textCopyHome";
import Solution from "@/components/Solution/Solution";
import "./Solutions.scss";

const Solutions = () => {
  return (
    <section className="solutions" id="solutions">
      <div className="solutions__inner">
        <h2 className="solutions__heading">
          Solutions
        </h2>
        <p className="solutions__lead">
          Software Built to Automate, Scale, and Simplify
        </p>

        <div className="solutions__container">

          {solutions.map(({ img, shortTitle, fullTitle, text, tag, alt }, idx) =>

            <Solution 
              key={idx}
              img={img}
              shortTitle={shortTitle}
              fullTitle={fullTitle}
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