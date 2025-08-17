"use client";
import React from 'react';

// When you press the button, the movies will be sorted by grade.
export default function OrderByGradeButton({ orderByGrade }) {
    return <button 
    className="btn btn-warning mt-2" 
    onClick={orderByGrade}>
        Sortera efter betyg
    </button>;
}

