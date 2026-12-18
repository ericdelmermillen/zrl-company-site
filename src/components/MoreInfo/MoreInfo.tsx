import { type NumberedPageSection } from "@/typing/interfaces";
import MoreInfoForm from "@/components/MoreInfoForm/MoreInfoForm";
import MoreInfoText from "@/components/MoreInfoText/MoreInfoText";
import "./MoreInfo.scss";

const MoreInfo = ({ sectionNumber }: NumberedPageSection) => {
  const sectionClass = sectionNumber % 2 === 0
    ? "moreInfo moreInfo--even"
    : "moreInfo moreInfo--odd";

  return (
    <section id="moreInfo" className={sectionClass}>
      <div className="moreInfo__inner">
        <MoreInfoText />
        <MoreInfoForm /> 
      </div>
    </section>
  );
};

export default MoreInfo;