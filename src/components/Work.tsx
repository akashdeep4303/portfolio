import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>AWS-Powered News Aggregator</h4>
                  <p>Serverless Architecture</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>AWS Lambda, DynamoDB, S3, API Gateway, Python, React</p>
            </div>
            <WorkImage image="/images/aws-news-aggregator.webp" alt="AWS News Aggregator" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>02</h3>
                <div>
                  <h4>SAMURAI</h4>
                  <p>Motion-Aware Zero-Shot Visual Tracker</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Python, PyTorch, OpenCV, Segment Anything Model (SAM)</p>
            </div>
            <WorkImage image="/images/samurai.webp" alt="SAMURAI Tracker" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>03</h3>
                <div>
                  <h4>Plastic and Algae Detection</h4>
                  <p>Ocean Environmental Monitoring</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Python, OpenCV, PyTorch, Matplotlib, Scikit-learn</p>
            </div>
            <WorkImage image="/images/plastic-algae-detection.webp" alt="Ocean Detection" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
