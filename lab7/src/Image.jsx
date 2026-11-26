import React from "react";
export default function Image({ name, caption, width }) {
  return (
    <figure>
      <a href="https://www.kotor.me/">
        <img
          className="city-photo"
          src={"../assets/" + name + ".jpg"}
          alt={caption}
          style={{ width }}
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
