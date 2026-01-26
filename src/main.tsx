import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import PokemonGrid from "./components/PokemonGrid";
import SearchPage from "./components/SearchPage";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/pokemons" element={<PokemonGrid />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>
        {/* Uncomment the line below to enable React Query Devtools */}
        {/* <ReactQueryDevtools initialIsOpen={false} />  */}
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
