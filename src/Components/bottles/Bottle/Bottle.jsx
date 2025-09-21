import React from 'react';
import './Bottle.css';

const Bottle = ({bottle, handleAddToCart}) => {
    const {img, name, price, stock} = bottle
    // console.log(bottle);
    return (
        <div className='card bottle'>
            <img src={img}></img>
            <h3>{name}</h3>
            <h3>${price}</h3>
            <p>Available: {stock}</p>
            <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;