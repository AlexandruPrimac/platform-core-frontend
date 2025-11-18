import './App.css'
import {Toaster} from "sonner";
import HomePage from "./pages/HomePage.tsx";
import {BrowserRouter, Route, Routes} from "react-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import AboutPage from "./pages/AboutPage.tsx";

const queryClient = new QueryClient()

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/about" element={<AboutPage/>}/>
                </Routes>
                <Toaster position="top-right" richColors closeButton/>
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App
