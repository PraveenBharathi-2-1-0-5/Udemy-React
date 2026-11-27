import React from "react";

function CourseCard(props) {
    return (
        <div className="primary-container">

            <div className="primary-top">

                <img
                    className="img-1"
                    src={props.image}
                    alt={props.title}
                />

                <div className="primary-top__bottom">
                    <h3>{props.title}</h3>
                    <h5>{props.instructor}</h5>
                </div>

            </div>

            <div className="primary-bottom">

                <ul className="primary-bottom__top">

                    <li className="primary-bottom__top__1">
                        Bestseller
                    </li>

                    <li className="primary-bottom__top__2">
                        <span>★</span> {props.rating}
                    </li>

                    <li className="primary-bottom__top__3">
                        {props.reviews} ratings
                    </li>

                </ul>

                <div className="primary-bottom__bottom">

                    <div className="primary-bottom__bottom__1">
                        {props.price}
                    </div>

                    <div className="primary-bottom__bottom__2">
                        {props.oldPrice}
                    </div>

                </div>

            </div>

        </div>
    );
}

export default CourseCard;