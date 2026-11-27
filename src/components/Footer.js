import React from "react";
import nasdaq from "../images/nasdaq-light.svg"
import volks from "../images/volkswagen-light.svg"
import light from "../images/netapp-light.svg"
import brite from "../images/eventbrite-light.svg"
import inverted from "../images/logo-udemy-inverted.svg"


function Footer() {
    return (
        <footer className="footer">

            <div className="footer-1">

                <p className="footer-1-one">
                    Top companies choose
                    <span className="bottom-span">
                        Udemy Business
                    </span>
                    to build in-demand career skills.
                </p>

                <div className="footer-1-images">
                    <img src= {nasdaq} alt="nasdaq" />
                    <img src= {volks} alt="volks" />
                    <img src={light} alt="light" />
                    <img src={brite} alt="brite"/>
                </div>

            </div>

            <section className="footer-2">

                <div className="column-1">
                    <h2 className="list-heading">About</h2>
                    <ul className="list-box">
                        <li className="list">About us</li>
                        <li className="list">Careers</li>
                        <li className="list">Contact us</li>
                        <li className="list">Blog</li>
                        <li className="list">Investors</li>
                        <li className="list">Find more on Coursera</li>
                    </ul>
                </div>

                <div className="column-1">
                    <h2 className="list-heading">Discover Udemy</h2>
                    <ul className="list-box">
                        <li className="list">Get the app</li>
                        <li className="list">Teach on Udemy</li>
                        <li className="list">Plans and Pricing</li>
                        <li className="list">Affiliate</li>
                        <li className="list">Help and Support</li>
                    </ul>
                </div>

                <div className="column-1">
                    <h2 className="list-heading">Udemy for Business</h2>
                    <ul className="list-box">
                        <li className="list">Udemy Business</li>
                    </ul>
                </div>

                <div className="column-1">
                    <h2 className="list-heading">Legal & Accessibility</h2>
                    <ul className="list-box">
                        <li className="list">Accessibility statement</li>
                        <li className="list">Privacy policy</li>
                        <li className="list">Sitemap</li>
                        <li className="list">Terms</li>
                    </ul>
                </div>

            </section>

            <section className="footer-3">

                <div className="bottom-col">
                    <img
                        className="footer-image"
                        src= {inverted}
                        alt="Udemy"
                    />

                    <div className="col-2">
                        © 2026 Udemy, Inc.
                    </div>
                </div>

                <button className="cookie">Cookie settings</button>

          <button type="button">🌐 English</button>

            </section>

        </footer>
    );
}

export default Footer;