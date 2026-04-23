import React from 'react';
import arrow from '../pict/Arrow_3.svg';
import '../css/aboutus.css';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <div className='about__us'>
      <div className="about-us-top">
        <div className="who-we-are">
          <h3>Хто ми ?</h3>
          <p>Наша основна місія, основні напрямки,
            мета до якої ми прагнемо.</p>
          <Link to='/who-we-are' className='police-btn-1'><img src={arrow} alt="arrow" /></Link>
        </div>
        <div className="participants">
          <h3>Члени організації</h3>
          <p>Наша організація має більше 300
            висококваліфікованих спеціалістів.</p>
          <Link to="/organisation-members" className='police-btn-1'><img src={arrow} alt="arrow" /></Link>
        </div>
      </div>
      <div className="about-us-bottom">
        <div className="ceo">
          <h3>Члени правління</h3>
          <p>Наша організація має більше 300
            висококваліфікованих спеціалістів.</p>
          <Link to="/membership" className='police-btn-1'>
            <img src={arrow} alt="arrow" /></Link>
        </div>
        <div className="police">
          <h3>Кодекс етики</h3>
          <p>Наша організація має більше 300
            висококваліфікованих спеціалістів.</p>
          <Link to="/ethic-police" className='police-btn-1'><img src={arrow} alt="arrow" /></Link>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
