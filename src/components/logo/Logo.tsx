import React from 'react';
import logoImg from './Logo.png';
import './Logo.css';
import {useSelector} from "react-redux";
import {RootState} from "../../store";

export default function Logo() {

    const screenSize = useSelector((state: RootState) => state.ui.screenSize);

    return (
        <div className='logo-div'>
            {screenSize === 'mobile' ?
                <img
                src={logoImg}
                className='logo'
                alt='T1 on Tour logo of a location pin'
            />
            :
                <h1 className='logo-h1'>
                    T<span className='logo-highlight'>1</span> on Tour
                </h1>
            }
        </div>
    );
}