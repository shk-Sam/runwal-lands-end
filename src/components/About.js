import React from "react";
import CountUp from "react-countup";
const statsData = [
  { number: 45, label: "Years of Legacy" },
  { number: 50, label: "Projects Delivered" },
  { number: 51, label: "Awards & Accolades" },
  { number: 48000, label: "Happy Families" },
];

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2>About Us</h2>
        <p>
          Established in 1978, Runwal Realty, based in Mumbai, stands as India's premier and leading real estate developer, operating in residential, commercial, and organized retail
          <br/>
          verticals across Mumbai, Thane & Pune. Over the last four decades, Runwal Realty has delivered more than 50+ landmark projects. The company has brought joy to more than
          <br/>
          48,000 happy families across Mumbai. In addition to residential projects, Runwal Realty is also a pioneer in developing malls and is renowned for its iconic projects - R City
          <br/>
          and R Mall in Mumbai.
        </p>

        <div className="about-content">
          <div className="about-text"></div>
          <div className="about-image">
            <img src="/assets/about-image.jpg" alt="About Runwal" />
          </div>
        </div>

        <div className="about-stats">
          {statsData.map((stat, index) => (
            <div className="stat-card" key={index}>
              <h3>
                <CountUp 
                  end={stat.number} 
                  duration={5} 
                  separator="," 
                  enableScrollSpy 
                  scrollSpyOnce={true} 
                />
                +  {/* Always show the plus sign */}
              </h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
