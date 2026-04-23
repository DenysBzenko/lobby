import React from 'react'
import linkedin from '../pict/linkedin.svg'
import fb from '../pict/facebook.svg'
import insta from '../pict/insta.svg'
import '../css/memberitem.css'

const Memberitem = ({ img, name, position, role, description }) => {
    const [showText, setShowText] = React.useState(false);
    const clickText = () => setShowText(!showText);
    const closeText = (e) => {
        if (e) e.stopPropagation();
        setShowText(false);
    }

    return (
        <div className='memberitem' onClick={clickText}>
            <div className='memberitem__img-wrapper'>
                <img className='memberitem__img' src={img} alt="" />
            </div>
            <div className='memberitem__info'>
                <h3 className='memberitem__name'>{name}</h3>
                <p className='memberitem__position'>{position}</p>
            </div>

            {showText && (
                <div className='modalblock' onClick={closeText}>
                    <div className='modalblock__content' onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={closeText}>+</button>
                        <div className='modalblock__img'>
                            <img src={img} alt="" />
                        </div>
                        <div className='modalblock__text'>
                            <h3>{name}</h3>
                            <p>{position}</p>
                            <p>{role}</p>
                            <p>{description}</p>
                            <div className='modalblock__social-links'>
                                <a href=""><img src={linkedin} alt="LinkedIn" /></a>
                                <a href=""><img src={fb} alt="Facebook" /></a>
                                <a href=""><img src={insta} alt="Instagram" /></a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Memberitem
