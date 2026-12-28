import HeroSolution from "@/components/HeroSolution/HeroSolution";
import "./Hero.scss";

const Hero= () => {
  return (
    <header className="hero">
      <div className="hero__inner">

        <div className="hero__overlay" />
        <div className="hero__accentBar" />

        <div className="hero__content">

          <div className="hero__text">
            <h1 className="hero__heading">
              <span className="hero__custom">Custom</span> Software
            </h1>
            <p className="hero__subheading">
              <span className="hero__to">
                Built To{" "}
              </span>
              <br className="hero__break"/>
              <HeroSolution />
            </p>
            <p className="hero__lead">
              From first call to launch, you work directly with the developer building your software.
            </p>
            <a href="#contact" className="hero__button">
              GET IN TOUCH
            </a>
          </div>
          
        </div> 

      </div>
    </header>
  );
};

export default Hero;