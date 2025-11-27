import React, { Component } from "react";

class Content extends Component {
    componentDidMount() {
        const el1 = document.querySelector("h3");
        const el2 = document.querySelector("h3 + ul");

        const colors1 = { background: "red", text: "black" };
        const colors2 = { background: "green", text: "white" };

        let toggledEl1 = false;
        let toggledEl2 = false;

        el1.addEventListener("click", () => {
            if (!toggledEl1) {
                el1.style.backgroundColor = colors1.background;
                el1.style.color = colors1.text;
            } else {
                el1.style.backgroundColor = colors2.background;
                el1.style.color = colors2.text;
            }
            toggledEl1 = !toggledEl1;
        });

        el2.addEventListener("click", () => {
            if (!toggledEl2) {
                Array.from(el2.children).forEach(li => {
                    li.style.backgroundColor = colors2.background;
                    li.style.color = colors2.text;
                });
            } else {
                Array.from(el2.children).forEach(li => {
                    li.style.backgroundColor = colors1.background;
                    li.style.color = colors1.text;
                });
            }
            toggledEl2 = !toggledEl2;
        });
    }

    render() {
        return (
            <div>
                <h3>Хобі:</h3>
                <ul>
                    <li>Спорт</li>
                    <li>Музика</li>
                    <li>Малювання</li>
                    <li>Головоломки</li>
                </ul>

                <h3>Улюблені книги:</h3>
                <ol>
                    <li>"Джейн Ейр" Ш. Бронте</li>
                    <li>"1984" Дж. Орвелл</li>
                    <li>"Ми були брехунами" Е. Локгарт</li>
                    <li>"Квіти для Елджернона" Д. Кіз</li>
                </ol>

                <h3>Улюблене місто - Львів</h3>
                <p>
                    Львів - це місто, яке поєднує в собі давню історію та сучасну атмосферу.
                    Воно відоме своєю архітектурою, що зберегла риси різних епох - від готики до модерну.
                    Особливу чарівність місту надають вузькі вулички, затишні кав’ярні та величні собори.
                    Львів є культурним центром заходу України, де регулярно проводяться фестивалі музики,
                    кіно та мистецтва. Атмосфера цього міста надихає на творчість і залишає теплі спогади
                    в кожного, хто тут побував.
                </p>
            </div>
        );
    }
}

export default Content;
