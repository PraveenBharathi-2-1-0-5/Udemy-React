import React from "react";
import quote from "../images/quotes.png"

function ReviewCard(props) {
    return (
        <div className="review-box">

            <article>

                <div className="review-box-top">
                    <img
                        className="quote-img"
                        src= {quote}
                        alt="Quote"
                    />

                    <p>{props.review}</p>
                </div>

                <div className="review-box-bottom">

                    <img
                        className="person-1"
                        src={props.image}
                        alt={props.name}
                    />

                    <p className="detail-1">{props.name}</p>

                    <p className="detail-2">{props.designation}</p>

                    <p className="detail-3">{props.link}</p>

                </div>

            </article>

        </div>
    );
}

export default ReviewCard;