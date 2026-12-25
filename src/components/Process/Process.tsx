import { type NumberedPageSection } from "@/typing/interfaces";
import ProcessItem from "@/components/ProcessItem/ProcessItem";
import { processes } from "@/content/home";
import "./Process.scss";

const Process = ({ sectionNumber }: NumberedPageSection) => {
  const sectionClass = sectionNumber % 2 === 0
    ? "process process--even"
    : "process process--odd";
  
  return (
    <section id="process" className={sectionClass}>
      <div className="process__inner">
        <h2 className="process__heading">
          Process
        </h2>
        <p className="process__lead">
          From First Call to Launch, and Beyond.
        </p>

        {processes.map(({ heading, lead, img, imgDesc, bullets }, idx) => (
          
          <ProcessItem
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

export default Process;