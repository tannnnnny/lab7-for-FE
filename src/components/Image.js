import React, { useState } from "react";
import lvivImage from "../images/lviv.jpg";

function Image() {
    const [image, setImage] = useState(false);
    const [scale, setScale] = useState(1);

    const addImage = () => {
        if (!image) {
            setImage(true);
        } else {
            alert("Зображення вже додано!");
        }
    };

    const increaseImage = () => {
        if (image) setScale(prev => prev + 0.1);
    };

    const decreaseImage = () => {
        if (image && scale > 0.3) setScale(prev => prev - 0.1);
    };

    const removeImage = () => {
        setImage(false);
        setScale(1);
    };

    return (
        <div>
            <div className="buttons">
                <button onClick={addImage}>Додати зображення</button>
                <button onClick={increaseImage}>Збільшити</button>
                <button onClick={decreaseImage}>Зменшити</button>
                <button onClick={removeImage}>Видалити</button>
            </div>
            {image && (
                <img
                    src={lvivImage}
                    alt="Львів"
                    style={{ width: `${400 * scale}px`, display: "block", marginTop: "10px" }}
                />
            )}
        </div>
    );
}

export default Image;
