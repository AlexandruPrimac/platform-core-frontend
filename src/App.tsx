import './App.css'
import {Toaster} from "sonner";
import HomePage from "./pages/HomePage.tsx";
import {BrowserRouter, Route, Routes} from "react-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import AboutPage from "./pages/AboutPage.tsx";
import LobbyPage from "./pages/LobbyPage.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {RouteGuard} from "./components/common/RouteGuard.tsx";
import LibraryPage from "./pages/LibraryPage.tsx";

const queryClient = new QueryClient()

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<HomePage/>}/>
                        <Route path="/about" element={<AboutPage/>}/>
                        <Route path="/lobbyPage" element={<LobbyPage/>}/>
                        <Route path="/profile" element={<RouteGuard><ProfilePage/></RouteGuard>}/>
                        <Route path="/library" element={<RouteGuard><LibraryPage/></RouteGuard>}/>
                    </Routes>
                    <Toaster position="top-right" richColors closeButton/>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App
