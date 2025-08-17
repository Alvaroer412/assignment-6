"use client";
import React from 'react';

/*
Shows the movies in a list with their title and rating.
There's also a button to remove the movie(s).
*/
export default function Movie({ movie, index, deleteMovie }) {
    return (
        <li className="list-group-item d-flex align-items-center" 
        data-title={movie.title} 
        data-grade={movie.grade}>
            <h3 className="me-auto">{movie.title}</h3>
            <div className="d-flex align-items-center">
                {Array(movie.grade).fill().map((_, i) => (
                    <img 
                    key={i} 
                    className="ms-2" 
                    src="/images/star.png"  />
                ))}
                <img 
                src="/images/delete.png" 
                className="ms-2 ms-auto" 
                style={{ cursor: 'pointer' }} 
                onClick={() => deleteMovie(index)} />
            </div>
        </li>
    );
}