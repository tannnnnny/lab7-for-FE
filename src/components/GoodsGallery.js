import React from "react";
import GoodsCard from "./GoodsCard";

import laptopImg from "../images/laptop.jpg";
import phoneImg from "../images/phone.webp";
import headphonesImg from "../images/headphones.webp";
import cameraImg from "../images/camera.jpg";
import keyboardImg from "../images/keyboard.jpg";
import mouseImg from "../images/mouse.webp";

const goods = [
    { id: 1, title: "Ноутбук", price: 38750, image: laptopImg },
    { id: 2, title: "Смартфон", price: 22900, image: phoneImg },
    { id: 3, title: "Навушники", price: 1500, image: headphonesImg },
    { id: 4, title: "Камера", price: 3800, image: cameraImg },
    { id: 5, title: "Клавіатура", price: 900, image: keyboardImg },
    { id: 6, title: "Миша", price: 500, image: mouseImg }
];

const GoodsGallery = () => {
    return (
        <div style={styles.gallery}>
            {goods.map(item => (
                <GoodsCard
                    key={item.id}
                    image={item.image}
                    title={item.title}
                    price={item.price}
                />
            ))}
        </div>
    );
};

const styles = {
    gallery: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: "30px"
    }
};

export default GoodsGallery;
