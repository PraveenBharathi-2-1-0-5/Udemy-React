import React from "react";
import bulb from "../images/lightbulb.png"

function TopicSearch() {
    return (
        <section className="search-section">

            <div className="section-top">

                <div className="bulb-box">
                    <img
                        className="bulb"
                        src= {bulb}
                        alt="Lightbulb"
                    />
                </div>

                <div className="bulb-neighbor">
                    <h3 className="bulb-neighbor-1">
                        Suggest a Topic
                    </h3>

                    <p className="bulb-neighbor-2">
                        Enter a topic you're interested in.
                        We'll suggest related ideas to help you explore more.
                    </p>
                </div>

            </div>

            <div className="section-bottom">
                <input
                    className="topics-search-bar"
                    type="text"
                    placeholder="Enter a topic..."
                />
            </div>

        </section>
    );
}

export default TopicSearch;