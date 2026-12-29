import BulletCheck from "@/components/BulletCheck/BulletCheck";
import { values, valuesHeading, valuesLead } from "@/content/home";
import { YOUTUBE_VIDEO_ID } from "@/constants/settings";
import "./Values.scss";

// unlisted video on my youtube to embed: viewable and embeddable but not discoverable

const embedUrl = YOUTUBE_VIDEO_ID
  ? `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?playsinline=1&rel=0`
  : null;

// console.log(YOUTUBE_VIDEO_ID)

const Values = () => {
  return (
    <div id="values" className="values">
      <div className="values__inner">
        <h2 className="values__heading">
          {valuesHeading}
        </h2>

        <p className="values__lead">
          {valuesLead}
        </p>

        {embedUrl 
        
          ? (
              <div className="values__video-container">
                <iframe
                  className="values__video"
                  src={embedUrl}
                  title="Zidgy Road Labs - Values"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            )
          : null
        }

        <ul className="values__points">

          {values.map((item, idx) => (

            <BulletCheck
              key={idx}
              {...item}
            />

          ))}

        </ul>

      </div>
    </div>
  );
};

export default Values;