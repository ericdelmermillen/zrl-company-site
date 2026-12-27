import Contact from "@/components/Contact/Contact";
import Expertise from "@/components/Expertise/Expertise";
import Hero from "@/components/Hero/Hero";
import Process from "@/components/Process/Process";
import Solutions from "@/components/Solutions/Solutions";
import Subscribe from "@/components/Subscribe/Subscribe";
import Values from "@/components/Values/Values";
import "./HomePage.scss";

const HomePage = () => {
  let sectionNumber = 0;
  return (
    <div className="homePage">
      <div className="homePage__inner">
        <Hero />
        <main className="homePage__main">
          <div className="homePage__content">
            {/* 
                -- Partners carousel requires logos from client comapnies 
                -- might rename to Clients or similar 
            */}
            {/* <Partners /> */}
            <Contact sectionNumber={++sectionNumber}/>
            <Solutions sectionNumber={++sectionNumber}/>
            <Process sectionNumber={++sectionNumber}/>
            <Expertise sectionNumber={++sectionNumber}/>
            <Values sectionNumber={++sectionNumber}/>
            <Subscribe sectionNumber={++sectionNumber}/>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HomePage;