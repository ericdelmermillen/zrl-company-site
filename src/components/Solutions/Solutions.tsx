import { solutions, solutionsHeading, solutionsLead } from "@/content/home";
import Solution from "@/components/Solution/Solution";
import "./Solutions.scss";

const Solutions = () => {
  return (
    <section id="solutions" className="solutions">
      <div className="solutions__inner">
        <h2 className="solutions__heading">
          {solutionsHeading}
        </h2>
        <p className="solutions__lead">
          {solutionsLead}
        </p>

        <div className="solutions__container">

          {solutions.map((item, idx) =>

            <Solution 
              key={idx}
              {...item}
            />
          )}

        </div>

      </div>
    </section>
  );
};

export default Solutions;