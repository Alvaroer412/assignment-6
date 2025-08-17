"use client";
import React from 'react';

// When you press the button, the movies will be sorted alphabetically.
export default function OrderByAlphaButton({ orderByAlpha }) {
    return <button 
    className="btn btn-primary mt-2 me-2" 
    onClick={orderByAlpha}>
        Sortera alfabetiskt
    </button>;
}

