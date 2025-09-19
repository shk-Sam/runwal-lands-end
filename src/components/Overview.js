import React from "react";

const Overview = () => {
    return (
        <div className="overview">
            <div className="info">
                <span>Overview</span>
                <h1>Runwal Lands End</h1>
                <p>A Home Where Nature Is Your Closest Neighbour.</p>
                <p>
                    Immerse yourself in a lifestyle that invites you to unwind amidst
                    nature's untouched beauty at Runwal Lands End. Surrounded by
                    approximately 1600 acres of lush greenery and offering 270° panoramic
                    views, this low-density development spans 10 acres with just 7 towers.
                    Enjoy a 1 lakh sq. ft. vehicle-free podium and a community enriched
                    with hundreds of trees. With 70+ world-class amenities, this landmark
                    redefines Thane,s residential landscape.
                </p>
                {/* Download Brochure Button */}
                <a
                    href="/assets/brochure.pdf" // replace with actual PDF path
                    className="download-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Download Brochure <span className="arrow">→</span>
                </a>
            </div>

            <div className="form">
                <form>
                    <h4>Register Your Interest</h4>
                    <input type="text" placeholder="Name" required />
                    <input type="email" placeholder="Email" required />
                    <input type="tel" placeholder="Phone Number" required />

                    <div className="checkbox">
                        <label>
                            <input
                                type="checkbox"
                                defaultChecked
                                style={{ width: "15px", height: "15px" }} // smaller checkbox
                            />
                            I hereby authorize to send notification on SMS, calls, RCS.
                        </label>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Overview;
