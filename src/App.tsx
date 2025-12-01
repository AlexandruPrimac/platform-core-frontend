import {Toaster} from "sonner";
import HomePage from "./pages/HomePage.tsx";
import {BrowserRouter, Route, Routes, useLocation} from "react-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import AboutPage from "./pages/AboutPage.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {RouteGuard} from "./components/common/RouteGuard.tsx";
import LibraryPage from "./pages/LibraryPage.tsx";
import {AnimatePresence} from "framer-motion";
import {PageWrapper} from "./components/common/PageWrapper.tsx";
import GameSummaryPage from "./pages/GameSummaryPage.tsx";
import {LobbyPageWrapper} from "./pages/LobbyPageWrapper.tsx";
import BasketPage from "./pages/BasketPage.tsx";
import {BasketProvider} from "./context/BasketContext.tsx";
import StorePage from "./pages/StorePage.tsx";
import SuccessPage from "./pages/PaymentSucessPage.tsx";
import FriendsPage from "./pages/FriendsPage.tsx";
import DeveloperDashboardPage from "./pages/DeveloperDashboardPage.tsx";
import AdminDashboardPage from "./pages/AdminDashboardPage.tsx";

const queryClient = new QueryClient()

function AppRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageWrapper><HomePage/></PageWrapper>}/>
                <Route path="/about" element={<PageWrapper><AboutPage/></PageWrapper>}/>
                <Route path="/lobby/:lobbyId"
                       element={<PageWrapper><RouteGuard><LobbyPageWrapper/></RouteGuard></PageWrapper>}/>
                <Route path="/profile" element={<PageWrapper><RouteGuard><ProfilePage/></RouteGuard></PageWrapper>}/>
                <Route path="/library" element={<PageWrapper><RouteGuard><LibraryPage/></RouteGuard></PageWrapper>}/>
                <Route path="/friends" element={<PageWrapper><RouteGuard><FriendsPage/></RouteGuard></PageWrapper>}/>
                <Route path="/basket" element={<PageWrapper><RouteGuard><BasketPage/></RouteGuard></PageWrapper>}/>
                <Route path="/success" element={<PageWrapper><RouteGuard><SuccessPage/></RouteGuard></PageWrapper>}/>
                <Route path="/store" element={<PageWrapper><RouteGuard><StorePage/></RouteGuard></PageWrapper>}/>
                <Route path="/game-summary/:id" element={<PageWrapper><RouteGuard><GameSummaryPage/></RouteGuard></PageWrapper>}/>
                <Route path="/developer" element={<PageWrapper><RouteGuard><DeveloperDashboardPage/></RouteGuard></PageWrapper>}/>
                <Route path="/admin" element={<PageWrapper><RouteGuard><AdminDashboardPage/></RouteGuard></PageWrapper>}/>
            </Routes>
        </AnimatePresence>
    )
}

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BasketProvider>
                    <BrowserRouter>
                        <AppRoutes/>
                        <Toaster position="top-right" richColors closeButton/>
                    </BrowserRouter>
                </BasketProvider>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App