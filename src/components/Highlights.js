const highlightsData = [
  { img: "/assets/h1.png", title: "Resort Style Living" },
  { img: "/assets/h2.png", title: "Spacious and efficiently designed" },
  { img: "/assets/h3.png", title: "Natural light & ventilation streaming in from large balconies" },
  { img: "/assets/h4.png", title: "270° breathtaking views of the Ulhas River" },
  { img: "/assets/h5.png", title: "Amenities spread across 6 acres" },
  { img: "/assets/h6.png", title: "3 levels of resort-style clubhouse" },
  { img: "/assets/h1.png", title: "Around 1 Lac Sq. ft. vehicle-free podium area" },
  { img: "/assets/h8.png", title: "75% Open Green Spaces" },
];

const Highlights = () => {
  return (
    <>
    <div className="project">
      <p>Project</p>
      <h2>Highlights</h2>
    </div>
    <div className="highlights-container">
      {highlightsData.map((item, index) => (
        <div className="highlight-box" key={index}>
          <img src={item.img} alt={item.title} />
          <span>{item.title}</span>
        </div>
      ))}
    </div>
    </>
  );
};


export default Highlights;
