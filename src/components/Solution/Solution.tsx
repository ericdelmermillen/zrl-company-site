import Image from "next/image";
import { type SolutionItem } from "@/typing/interfaces";
import "./Solution.scss";

const Solution = ({ img, titleShort, titleFull, text, tag, alt }: SolutionItem) => {
  return (
    <article className="solution">
      <div className="solution__inner">
        <div className="solution__imageBox">
          <Image 
            className="solution__image"
            src={img} 
            alt={alt}
            fill
            sizes="(min-width: 900px) 50vw, 100vw"
          />
        </div>
        <h3 className="solution__title">
          <span className="solution__titleShort">{titleShort}</span>
          <span className="solution__titleFull">{titleFull}</span>
        </h3>
        <p className="solution__text">{text}</p>
        <span className="solution__tag">{tag}</span>
      </div>
    </article>
  );
};

export default Solution;