import "@/css/ServiceComponentsCss/InnerService/textscroll.css"

const marquee2 = [
    "Social Media Management Services",
    "Social Media Management Services",
    "Social Media Management Services",
    "Social Media Management Services",
  ];

export default function TextScroll({marquee=marquee2}) {
    return(
<div className="banner-marquee">
        <div className="marquee-section marquee-speed">
          {marquee.map((item, index) => (
            <span
              key={index}
              className="banner-marquee-text"
              style={{ color: "#ffffff" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
        );
    }