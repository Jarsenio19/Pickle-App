import React, { useEffect } from 'react'
import ME from '../../assets/ME1.png'
import './Hero.css'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import ScrollReveal from "scrollreveal";
import { Link } from 'react-router';

const Hero = () => {

  useEffect(() => {
    const sr = ScrollReveal();

    const baseOption = {
      distance: "50px",
      origin: "bottom",
      duration: 1000,
      reset: true,
    };

    const reveals = [
      { selector: ".image-side img", option: { origin: "right" } },
      { selector: ".text-box h2", option: { delay: 500 } },
      { selector: ".text-box h1", option: { delay: 1000 } },
      { selector: ".text-box p", option: { delay: 1500 } },
      { selector: ".text-box button", option: { delay: 2000 } },
      { selector: ".socials li ", option: { delay: 2500, interval: 200 } },
    ];
    reveals.forEach(({ selector, option }) => {
      sr.reveal(selector, {
        ...baseOption,
        ...option,
      });
    });
  }, []);
  return (
    <>

      <div className='container'>

        <div className='hero-wrapper'>

          <div className="text-box">
            <h2>JOIN OUR CLUB</h2>

            <h1>
              Pickleball For Your
              Healthy Life
            </h1>

            <p>
              Join our club and discover the benefits of pickleball.
              Improve your fitness, reduce stress, and enjoy a fun,
              active lifestyle with exciting games and friendly matches.
            </p>

            <Link to='/registration'>
              <button>BOOK NOW</button>
            </Link>


            <ul className="socials">
              <li>
                <FaFacebookF className="img" />
              </li>
              <li>
                <FaTwitter className="img" />
              </li>
              <li>
                <IoLogoInstagram className="img" />
              </li>
            </ul>
          </div>

          {/* RIGHT SIDE */}
          <div className="image-side">
            <div className="circle"></div>
            <img
              src={ME}
              alt="Pickleball Player"
            />
          </div>
        </div>
      </div>


    </>
  )
}

export default Hero