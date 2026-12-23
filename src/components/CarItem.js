import React from 'react'
import './CarItem.css'

export default function CarItem({ carData, onEdit }) {
    return (
        <div className="car-card">
            <img className="car-img" src={carData.photoUrl} alt={carData.modelName} />

            <div className="car-info">
                <h2>{carData.modelName}</h2>
                <h3>{carData.brandName}</h3>
                <h3 className="car-price">{carData.cost} $</h3>

                <button className="car-btn" onClick={() => {
                    onEdit(carData);
                }}>
                    Edit
                </button>
            </div>
        </div>
    )
}
