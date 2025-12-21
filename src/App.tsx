import {Toaster} from "sonner";
import {BrowserRouter, Route, Routes, useLocation} from "react-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {AnimatePresence} from "framer-motion";
import {useContext} from "react";
import SecurityContextProvider from "./context/security/SecurityContextProvider.tsx";
import SecurityContext from "./context/security/SecurityContext.ts";
import {BasketProvider} from "./context/basket/BasketContext.tsx";
import {RouteGuard} from "./components/common/RouteGuard";
import {PageWrapper} from "./components/common/PageWrapper";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProfilePage from "./pages/ProfilePage";
import StorePage from "./pages/StorePage";
import LibraryPage from "./pages/LibraryPage";
import BasketPage from "./pages/BasketPage";
import FriendsPage from "./pages/FriendsPage";
import SuccessPage from "./pages/PaymentSuccessPage.tsx";
import GameSummaryPage from "./pages/GameSummaryPage";
import {LobbyPageWrapper} from "./pages/LobbyPageWrapper";
import GameOverviewPage from "./pages/GameOverviewPage";
import StatsPage from "./pages/StatsPage";
import DeveloperDashboardPage from "./pages/DeveloperDashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

const queryClient = new QueryClient();

function Protected({children}: { children: React.ReactNode }) {
    return (
        <PageWrapper>
            <RouteGuard>{children}</RouteGuard>
        </PageWrapper>
    );
}

function AppRoutes() {
    const location = useLocation();
    const {isGuest, isDeveloper, isAdmin} = useContext(SecurityContext);

    const showPlayerRoutes = isGuest || (!isDeveloper && !isAdmin);

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                {/* PUBLIC ROUTES */}
                <Route path="/" element={<PageWrapper><HomePage/></PageWrapper>}/>
                <Route path="/about" element={<PageWrapper><AboutPage/></PageWrapper>}/>

                {/* AUTHENTICATED ROUTES */}
                <Route path="/profile" element={<Protected><ProfilePage/></Protected>}/>
                <Route path="/store" element={<Protected><StorePage/></Protected>}/>
                <Route path="/stats" element={<Protected><StatsPage/></Protected>}/>
                <Route path="/game-summary/:id" element={<Protected><GameSummaryPage/></Protected>}/>
                <Route path="/lobby/:lobbyId" element={<Protected><LobbyPageWrapper/></Protected>}/>
                <Route path="/achievements/:gameId" element={<Protected><GameOverviewPage/></Protected>}/>

                {/* PLAYER & GUEST ROUTES */}
                {showPlayerRoutes && (
                    <>
                        <Route path="/library" element={<Protected><LibraryPage/></Protected>}/>
                        <Route path="/social" element={<Protected><FriendsPage/></Protected>}/>
                        <Route path="/basket" element={<Protected><BasketPage/></Protected>}/>
                        <Route path="/payment/success" element={<PageWrapper><SuccessPage/></PageWrapper>}
                        />

                        <Route path="/achievements" element={<Protected><GameOverviewPage/></Protected>}/>
                    </>
                )}

                {/* DEVELOPER ONLY */}
                {isDeveloper && (
                    <Route path="/developer" element={<Protected><DeveloperDashboardPage/></Protected>}
                    />
                )}

                {/* ADMIN ONLY */}
                {isAdmin && (
                    <Route path="/admin" element={<Protected><AdminDashboardPage/></Protected>}
                    />
                )}

                {/* FALLBACK */}
                <Route path="*" element={<PageWrapper><HomePage/></PageWrapper>}/>
            </Routes>
        </AnimatePresence>
    );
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
    );
}

export default App;
