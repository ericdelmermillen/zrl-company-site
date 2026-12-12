import HeroSolution from "@/components/HeroSolution/HeroSolution";
import "./Hero.scss";

const Hero= () => {
  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__overlay" />
        <div className="hero__accentBar" />
        <div className="hero__left">

          <div className="hero__text">
            <h1 className="hero__heading">
              {/* <span className="hero__software">Software</span> Solutions */}
              <span className="hero__software">Custom</span> Software
            </h1>
            <h2 className="hero__subheading">
              <span className="hero__for">
                Built to{" "}
              </span>
              <br className="hero__break"></br>
              <HeroSolution />
            </h2>
            <p className="hero__lead">
              {/* Build better, faster, smarter with software solutions crafted for your unique needs. */}
              From first call to launch, you work directly with the developer building your software.
            </p>
            <a href="#moreInfo" className="hero__button">
              {/* LEARN MORE */}
              {/* LET'S TALK */}
              GET IN TOUCH
            </a>
          </div>
          
        </div> 
        <div className="hero__right"></div>

      </div>
    </section>
  );
};

export default Hero;