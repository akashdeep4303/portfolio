import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Engineering</h4>
                <h5>Chandigarh University</h5>
              </div>
              <h3>2022 - 2026</h3>
            </div>
            <p>
              Pursuing Computer Science and Engineering with a CGPA of 8.2. 
              Specializing in Data Science, Machine Learning, and AI. 
              Actively involved in research projects and publications.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Summer Camp Participant</h4>
                <h5>Intelligent Systems and Smart Applications - CU</h5>
              </div>
              <h3>June 2024</h3>
            </div>
            <p>
              Worked on real-time ML model deployment, testing scalable solutions using cloud and edge resources. 
              Gained hands-on experience in deploying production-ready machine learning models.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Student & Researcher</h4>
                <h5>Chandigarh University</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently working on research projects including Vision-Based Drone Navigation using SAM + Kalman Filter. 
              Continuously learning and building projects in Deep Learning, Computer Vision, and Generative AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
