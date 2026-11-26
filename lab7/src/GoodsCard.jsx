import React from "react";
export default function GoodsCard({ name, photo, price }) {
  return (
    <article>
      <img src={"../assets/" + photo + ".jpg"} alt={name} />
      <h3>{name}</h3>
      <p>{price} грн</p>
    </article>
  );
}
