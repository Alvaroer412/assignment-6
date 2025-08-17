"use client";
import React, { useState } from 'react';
import AddMovieForm from './AddMovieForm';
import Movies from './Movies';
import OrderByAlphaButton from './OrderByAlphaButton';
import OrderByGradeButton from './OrderByGradeButton';


// Exports the function MovieApplication which is the main component of the application.

export default function MovieApplication() {
    //Keeps track of the movies added by the user
    const [movies, setMovies] = useState([]);

    //Adds a new movie to the list
    const addMovie = (title, grade) => {
        setMovies([...movies, { title, grade: parseInt(grade)}]);
    };

    //Deletes a movie from the list based on its index
    const deleteMovie = (index) => {
        setMovies(movies.filter((_, i) => i !== index));
    };


    //Orders the movies alphabetically
    const orderByAlpha = () => {
        const sorted = [...movies].sort((a, b) => a.title.localeCompare(b.title));
        setMovies(sorted);
    };

    //Orders the movies by grade
    const orderByGrade = () => {
        const sorted = [...movies].sort((a, b) => b.grade - a.grade);
        setMovies(sorted);
    };

    //Shows the main application
    return (
        <div className="container">
            <h1>Min filmlista</h1>
            <AddMovieForm addMovie={addMovie} />
            <hr/>
            <h2>Inlagda filmer</h2>
            <Movies movies={movies} deleteMovie={deleteMovie} />
            <OrderByAlphaButton orderByAlpha={orderByAlpha} />
            <OrderByGradeButton orderByGrade={orderByGrade} />
        </div>
    );
}

