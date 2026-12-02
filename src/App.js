import React from "react";

import Header from "./components/Header";
import Content from "./components/Content";
import GoodsCard from "./components/GoodsCard";

import "./style.css";

function App() {

    const goods = [
        {
            id: 1,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkhhP1jENZGr5deP0BCnX5S0jwN9-DwyiDoObDOm2TEw&s=10",
            name: "Мо́на Ліза",
            price: 200 
        },
        {
            id: 2,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe6JFb2Ks8uaWK-pIHKRnn3zGuWkqjbr2UGpdDnIF5KA&s=10",
            name: "Телефон",
            price: 8500
        },
        {
            id: 3,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtJuLWMMppjfoU0XxGVXRWXWONkTe40VX03l3koSs2TQ&s=10",
            name: "Коробка",
            price: 2500
        },
        {
            id: 4,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFTShVa4yOnvMDB7UJ7TtnXB27xHxu6kgWRknWawx7nA&s=10",
            name: "Машина",
            price: 15000
        },
        {
            id: 5,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhsvSruPTwPkl_IYQGhcVrqrLrmW-T3xjuc0NWqPX9Aw&s=10",
            name: "Шафа",
            price: 3200
        },
        {
            id: 6,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8fHwUAYRwptFRdoZlVz9gb2YjgeDUABnodjsxePPNlg&s=10",
            name: "Олівець",
            price: 18
        }
    ];

    return (
        <div className="container">

            <Header />

            <Content />

            <hr />

            <h2>Галерея товарів</h2>

            <div className="goods-gallery">

                {goods.map(product => (
                    <GoodsCard
                        key={product.id}
                        image={product.image}
                        name={product.name}
                        price={product.price}
                    />
                ))}

            </div>

        </div>
    );
}

export default App;
