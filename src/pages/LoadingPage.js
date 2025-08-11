// src/pages/LoadingPage.js
import React from "react";

export default function LoadingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg text-text">
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-brand/30 border-t-brand rounded-full animate-spin" />
      <h1 className="mt-6 text-xl font-semibold tracking-wide">Loading...</h1>
    </div>
  );
}
