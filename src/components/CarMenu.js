import React, { useRef, useState } from 'react'
import CarItem from './CarItem';
import './CarMenu.css'

export default function CarMenu() {

    const [carList, setCarList] = useState([]);

    const [carModel, setCarModel] = useState("");
    const [carBrand, setCarBrand] = useState("");
    const [carPrice, setCarPrice] = useState("");
    const [carImage, setCarImage] = useState("");

    const [selectedCarId, setSelectedCarId] = useState(0);

    const idCounterRef = useRef(1);
    const modelInputRef = useRef(null);

    const onModelInput = (event) => {
        setCarModel(event.target.value);
    }

    const onBrandInput = (event) => {
        setCarBrand(event.target.value);
    }

    const onPriceInput = (event) => {
        setCarPrice(event.target.value);
    }

    const onImageInput = (event) => {
        setCarImage(event.target.value);
    }

    const clearForm = () => {
        setCarModel("");
        setCarBrand("");
        setCarPrice("");
        setCarImage("");
    }

    const handleAddCar = () => {
        if (carModel.trim() !== "") {

            setCarList([
                ...carList,
                {
                    id: idCounterRef.current,
                    modelName: carModel,
                    brandName: carBrand,
                    cost: carPrice,
                    photoUrl: carImage
                }
            ]);

            clearForm();
            idCounterRef.current += 1;
            modelInputRef.current.focus();
        }
    }

    const startEditCar = (item) => {
        setCarModel(item.modelName);
        setCarBrand(item.brandName);
        setCarPrice(item.cost);
        setCarImage(item.photoUrl);
        setSelectedCarId(item.id);
        modelInputRef.current.focus();
    }

    const handleUpdateCar = () => {
        if (selectedCarId !== 0) {
            const remainingCars = carList.filter((item) => item.id !== selectedCarId);

            setCarList([
                ...remainingCars,
                {
                    id: selectedCarId,
                    modelName: carModel,
                    brandName: carBrand,
                    cost: carPrice,
                    photoUrl: carImage
                }
            ]);

            clearForm();
            setSelectedCarId(0);
        }
    }

    const orderByPriceDesc = () => {
        const orderedList = [...carList];
        orderedList.sort((first, second) => second.cost - first.cost);
        setCarList(orderedList);
    }

    const orderByPriceAsc = () => {
        const orderedList = [...carList];
        orderedList.sort((first, second) => first.cost - second.cost);
        setCarList(orderedList);
    }

    const orderByModelAZ = () => {
        const orderedList = [...carList];
        orderedList.sort((first, second) => {
            if (first.modelName.toLowerCase() > second.modelName.toLowerCase()) {
                return 1;
            }
            else {
                return -1;
            }
        });
        setCarList(orderedList);
    }

    return (
        <div className="car-container">

            <div className="car-box car-left">
                <h1>All Cars</h1>

                <section>
                    <button className="car-btn" onClick={orderByPriceDesc}>Higher To Lower</button>
                    <button className="car-btn" onClick={orderByPriceAsc}>Lower To Higher</button>
                    <button className="car-btn" onClick={orderByModelAZ}>A-Z</button>
                </section>

                {carList.length === 0 ? (
                    <h3>No cars yet</h3>
                ) : (
                    carList.map((item) => (
                        <CarItem key={item.id} carData={item} onEdit={startEditCar} />
                    ))
                )}
            </div>

            <div className="car-box car-right">
                <h1>Car Form</h1>

                <section>
                    <input
                        ref={modelInputRef}
                        className="car-input"
                        placeholder="Model"
                        value={carModel}
                        onChange={onModelInput}
                    />
                </section>

                <section>
                    <input
                        className="car-input"
                        placeholder="Vendor"
                        value={carBrand}
                        onChange={onBrandInput}
                    />
                </section>

                <section>
                    <input
                        className="car-input"
                        placeholder="Price"
                        value={carPrice}
                        onChange={onPriceInput}
                    />
                </section>

                <section>
                    <input
                        className="car-input"
                        placeholder="Image URL"
                        value={carImage}
                        onChange={onImageInput}
                    />
                </section>

                <section>
                    <button className="car-btn" onClick={handleAddCar}>Add</button>
                    <button className="car-btn" onClick={handleUpdateCar}>Update</button>
                </section>
            </div>

        </div>
    )
}
