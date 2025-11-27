import React from "react";

const GoodsCard = ({ image, title, price }) => {
    return (
        <div style={styles.card}>
            <img src={image} alt={title} style={styles.image} />
            <h4>{title}</h4>
            <p>Ціна: {price} грн</p>
        </div>
    );
};

const styles = {
    card: {
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        margin: "10px",
        width: "180px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
    },
    image: {
        width: "100%",
        height: "150px",
        objectFit: "contain",
        borderRadius: "4px",
        backgroundColor: "#f7f7f7"
    }
};

export default GoodsCard;
