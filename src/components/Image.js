import React, { useState } from "react";

function Image() {

    const [visible, setVisible] = useState(true);
    const [width, setWidth] = useState(600);

    function addImage() {
        setVisible(true);
    }

    function increaseImage() {
        setWidth(prevWidth => prevWidth + 100);
    }

    function decreaseImage() {
        setWidth(prevWidth => Math.max(100, prevWidth - 100));
    }

    function deleteImage() {
        setVisible(false);
    }

    return (
        <div>

            {visible && (
                <a
                    href="https://www.comune.roma.it/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img
                        src={`${process.env.PUBLIC_URL}https://s3.eu-west-1.amazonaws.com/ryo-prod-public-398019065442/public_9_merveilles_rome_antique_poster_en_040888d866.jpg`}
                        alt="The Colosseum"
                        style={{ width: width + "px" }}
                        className="city-image"
                    />
                </a>
            )}

            <div className="buttons">

                <button onClick={addImage}>
                    Додати
                </button>

                <button onClick={increaseImage} disabled={!visible}>
                    Збільшити
                </button>

                <button onClick={decreaseImage} disabled={!visible}>
                    Зменшити
                </button>

                <button onClick={deleteImage}>
                    Видалити
                </button>

            </div>

        </div>
    );
}

export default Image;