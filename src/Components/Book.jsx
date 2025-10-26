import React from "react";
import "./Book.css";

function Book({ image, title, author, selected, onSelect }) {
    return (
        <div
            className={`book${selected ? " selected" : ""}`}
            onClick={onSelect}>
            <img
                className='book__img'
                src={image}
                alt={title}
            />
            <h2 className='book__title'>{title}</h2>
            <div className='book__by'>BY</div>
            <h3 className='book__author'>{author}</h3>
        </div>
    );
}

export default Book;
