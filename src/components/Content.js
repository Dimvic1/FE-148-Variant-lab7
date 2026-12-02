import React from "react";
import Image from "./Image";

class Content extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            active9: false,
            active10: false
        };
    }

    changeColor9 = () => {
        this.setState(prevState => ({
            active9: !prevState.active9
        }));
    };

    changeColor10 = () => {
        this.setState(prevState => ({
            active10: !prevState.active10
        }));
    };

    render() {
        return (
            <main>

                <h2>Якубов Дмитро Вікторович</h2>

                <p>
                    Народився 12.06.2002 у місті Київ.
                </p>

                <p>
                    Навчався у школі №153.
                    Зараз навчаюся в КПІ імені Ігоря Сікорьского.
                </p>

                <h2>Мої хобі</h2>

                <ul>
                    <li>Програмування</li>
                    <li>Відеоігри</li>

                    <li
                        id="element9"
                        onClick={this.changeColor9}
                        className={this.state.active9 ? "active9" : ""}
                    >
                        Важка атлетика
                    </li>
                </ul>

                <h2
                    id="element10"
                    onClick={this.changeColor10}
                    className={this.state.active10 ? "active10" : ""}
                >
                    Мої улюблені книги
                </h2>

                <ol>
                    <li>Володар перснів: Братство персня</li>
                    <li>Гаррі Поттер і філософський камінь</li>
                    <li>Відьмак: Останнє бажання</li>
                </ol>

                <h2>Моє улюблене місто</h2>

                <p>
                    Рим (італ. Roma) — столиця Італії з 1870, адміністративний центр провінції Рим та області Лаціо.
                    Одне з найдавніших міст світу, столиця Стародавнього Риму.
                </p>

                <Image />

            </main>
        );
    }
}

export default Content;