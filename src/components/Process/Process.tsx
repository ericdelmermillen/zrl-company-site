import ProcessItem from "@/components/ProcessItem/ProcessItem";
import { processes } from "@/content/home";
import "./Process.scss";

const Process = () => {  
  return (
    <section id="process" className="process">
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