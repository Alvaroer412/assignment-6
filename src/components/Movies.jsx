"use client";
import React from 'react';
import Movie from './Movie';

/*
Creates a list with the movies. Passes movie info and
the deleteMovie function to the Movie component.
*/
export default function Movies ({movies, deleteMovie}) {
    return (
        <ul className="list-group">
            {movies.map((movie, index) => (
                <Movie key={index} movie={movie} index={index} deleteMovie={deleteMovie} />
            ))}
        </ul>
    );
}
