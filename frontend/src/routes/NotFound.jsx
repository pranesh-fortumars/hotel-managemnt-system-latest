import React from "react";
import Header from "../components/Shared/Header";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col">
      <Header title="Page Not Found" />
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-slate-100 mb-2">404</h1>
          <p className="text-gray-600 dark:text-slate-300 mb-6">The page you are looking for does not exist.</p>
          <a href="/" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Go Home</a>
        </div>
      </main>
    </div>
  );
}
