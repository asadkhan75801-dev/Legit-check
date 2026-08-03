// src/pages/Timeline.jsx
import React from "react";

const Timeline = () => {
    return (
        <div className="min-h-screen bg-[#0A0F1E] text-white flex flex-col items-center justify-start pt-20 px-4 text-center">
            <h1 className="text-5xl font-bold">
                <span className="text-blue-500">Analysis</span> <span className="text-white">Timeline</span>
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-gray-300">
                Watch how our AI analyzes emails step-by-step, building confidence scores through multiple security checkpoints.
            </p>

            {/* Spacer */}
            <div className="h-48" />

            <h2 className="text-4xl font-bold">
                <span className="text-blue-500">Confidence</span> <span className="text-white">Timeline</span>
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-gray-300">
                Step-by-step analysis showing how we detect suspicious emails
            </p>
        </div>
    );
};

export default Timeline;
