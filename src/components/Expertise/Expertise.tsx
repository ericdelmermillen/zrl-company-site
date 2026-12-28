import { expertiseItems, expertiseHeading, expertiseLead } from "@/content/home";
import ExpertiseItem from "@/components/ExpertiseItem/ExpertiseItem";
import "./Expertise.scss";

const Expertise = () => {
  return (
    <section id="expertise" className="expertise">
      <div className="expertise__inner">

        <h2 className="expertise__heading">
          {expertiseHeading}
        </h2>
        
        <p className="expertise__lead">
          {expertiseLead}
        </p>

        <ul className="expertise__items">

          {expertiseItems.map((item, idx) => (

            <ExpertiseItem
              key={idx}
              {...item}
            />

          ))}

        </ul>
      </div>
    </section>
  );
};

export default Expertise;