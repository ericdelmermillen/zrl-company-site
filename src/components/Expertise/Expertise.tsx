import { type NumberedPageSection } from "@/typing/interfaces";
import ExpertiseItem from "@/components/ExpertiseItem/ExpertiseItem";
import { expertise } from "@/textCopy/textCopyHome";
import "./Expertise.scss";

const Expertise = ({ sectionNumber }: NumberedPageSection) => {
  const sectionClass = sectionNumber % 2 === 0
    ? "expertise expertise--even"
    : "expertise expertise--odd";
  
  return (
    <section id="expertise" className={sectionClass}>
      <div className="expertise__inner">
        <h2 className="expertise__heading">
          Expertise
        </h2>
        <p className="expertise__lead">
          {/* We take pride in our expertise. With years of experience and a dedicated team, we deliver exceptional software solutions tailored to your needs. Our strong points include: */}
          What It Takes to Build It Right From Day One:
        </p>

        <ul className="expertise__items">

          {expertise.map(({ Icon, iconClassModifier, name, desc }, idx) => (

            <ExpertiseItem
              key={idx}
              Icon={Icon}
              iconClassModifier={iconClassModifier}
              name={name}
              desc={desc}
            />

          ))}

        </ul>
      </div>
    </section>
  );
};

export default Expertise;