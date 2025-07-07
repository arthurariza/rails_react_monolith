import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

const App = () => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="container">
          <header>
            <Link to="/">
              <p>Rails + React</p>
            </Link>
            <p>Rails + React</p>
          </header>
          <div className="container">
            <Routes>
              <Route path="/" element={<h1>Home</h1>} />
              <Route
                path="/:id/results"
                element={<h1>Results</h1>}
              />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
