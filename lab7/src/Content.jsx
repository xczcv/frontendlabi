import React from "react";
import Image from "./Image";
import GoodsCard from "./GoodsCard";
const views = [
  ["sunset", "Вечір над затокою"],
  ["harbour", "Порт Котора"],
  ["walk", "Набережна"],
  ["scooters", "Скутери біля пальм"],
];
const goods = [
  ["Листівка «Затока»", "sunset", 45],
  ["Постер «Набережна»", "walk", 220],
  ["Магніт «Порт»", "harbour", 75],
  ["Листівка «Скутери»", "scooters", 45],
  ["Панорама «Вечір»", "sunset", 260],
  ["Фотодрук «Причал»", "harbour", 150],
];
export default class Content extends React.Component {
  state = { appearance: {}, photos: [0], next: 1, width: 384 };
  toggle = (key) =>
    this.setState(({ appearance }) => ({
      appearance: {
        ...appearance,
        [key]: appearance[key] === "selected" ? "alternate" : "selected",
      },
    }));
  colorProps(key) {
    return {
      id: key,
      tabIndex: 0,
      className: this.state.appearance[key],
      onClick: () => this.toggle(key),
      onKeyDown: (event) => {
        if (["Enter", " "].includes(event.key)) {
          event.preventDefault();
          this.toggle(key);
        }
      },
    };
  }
  render() {
    const { photos, width } = this.state;
    return (
      <main className="sheet profile">
        <h1>Про себе</h1>
        <h2>Назарчук Олександр Андрійович</h2>
        <p>Я народився 19 лютого 2007 року в Києві.</p>
        <p>
          Навчався в ліцеї № 107 «Введенська» у Києві. Зараз навчаюся в КПІ ім.
          Ігоря Сікорського.
        </p>
        <h3>Мої захоплення</h3>
        <ul>
          <li>Спорт</li>
          <li>Подорожі</li>
          <li>Сон</li>
        </ul>
        <h3 {...this.colorProps("films")}>Улюблені фільми</h3>
        <ol {...this.colorProps("film-list")}>
          <li>Острів проклятих</li>
          <li>Крик</li>
          <li>Хлопці зі стволами</li>
        </ol>
        <h3>Котор, Чорногорія</h3>
        <p>
          Найбільше мені запам’яталася вечірня атмосфера Котора і захід сонця
          над затокою.
        </p>
        <div className="album">
          {photos.map((id) => (
            <Image
              key={id}
              name={views[id % 4][0]}
              caption={views[id % 4][1]}
              width={width}
            />
          ))}
        </div>
        <div className="controls">
          <button
            onClick={() =>
              this.setState((s) => ({
                photos: [...s.photos, s.next],
                next: s.next + 1,
              }))
            }
          >
            Додати
          </button>
          <button
            disabled={!photos.length || width >= 768}
            onClick={() => this.setState((s) => ({ width: s.width + 64 }))}
          >
            Збільшити
          </button>
          <button
            disabled={!photos.length || width <= 192}
            onClick={() => this.setState((s) => ({ width: s.width - 64 }))}
          >
            Зменшити
          </button>
          <button
            disabled={!photos.length}
            onClick={() =>
              this.setState((s) => ({ photos: s.photos.slice(0, -1) }))
            }
          >
            Видалити
          </button>
        </div>
        <h2>Сувеніри з Котора</h2>
        <div className="goods">
          {goods.map(([name, photo, price]) => (
            <GoodsCard key={name} name={name} photo={photo} price={price} />
          ))}
        </div>
      </main>
    );
  }
}
