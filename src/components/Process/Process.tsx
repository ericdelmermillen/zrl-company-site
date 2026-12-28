import ProcessItem from "@/components/ProcessItem/ProcessItem";
import { processes, processHeading, processLead } from "@/content/home";
import "./Process.scss";

const Process = () => {  
  return (
    <section id="process" className="process">
      <div className="process__inner">
        <h2 className="process__heading">
          {processHeading}
        </h2>
        <p className="process__lead">
          {processLead}
        </p>

        {processes.map((item, idx) => (
          
          <ProcessItem
            key={idx}
            {...item}
          />

        ))}
        
      </div>
    </section>
  );
};

export default Process;