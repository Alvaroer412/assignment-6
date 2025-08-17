"use client";
import React, { useState } from 'react';

//Exports the function AddMovieForm which allows the user to add a movie
export default function AddMovieForm({ addMovie }) {
    const [title, setTitle] = useState('');
    const [grade, setGrade] = useState('0');


    /*
    Fetches the values from the form and sends them to the addMovie function.
    Then it resets the form.
    It also checks that both title and grade are filled in.
    */
    const handleSubmit = (e) => {
        e.preventDefault();

        //If both title and grade are empty
        if (!title && grade === '0') {
            alert('Du måste ange både titel och betyg!');
        
          //If only title is empty  
        } else if (!title) {
            alert('Du måste ange en titel!');

          //If only grade is empty
        } else if (grade === '0') {
            alert('Du måste ange ett betyg!');

          //If both title and grade ARE filled in
        } else {
            addMovie(title, grade);
            setTitle('');
            setGrade('0');
        }   
    };

    //Returns the form for adding a movie
    return (
        <form className="mb-3" onSubmit={handleSubmit}>
            <fieldset>
                <legend>Lägg till en film</legend>
                <label>Titel:</label>
                <input 
                type="text" 
                className="form-control" 
                value={title} 
                placeholder="Titel här..."
                onChange={(e) => setTitle(e.target.value)}
                />
                <label>Betyg:</label>
                <select 
                className="form-control form-select" 
                value={grade} 
                onChange={(e) => setGrade(e.target.value)}>
                    <option value="0">Välj betyg här...</option>
                    <option value="1">1 Stjärna</option>
                    <option value="2">2 Stjärnor</option>
                    <option value="3">3 Stjärnor</option>
                    <option value="4">4 Stjärnor</option>
                    <option value="5">5 Stjärnor</option>
                </select>
                <input type="submit" className="btn btn-success mt-2" value="Spara film" />
            </fieldset>
        </form>

    );
}


