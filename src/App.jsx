import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './routes/PrivateRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Cars from './pages/Cars';
import Motos from './pages/Motos';
import MarcasRoupa from './pages/MarcasRoupa';
import Users from './pages/Users';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Cars />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/motos"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Motos />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/marcas-roupa"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <MarcasRoupa />
                                </Layout>
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/usuarios"
                        element={
                            <PrivateRoute adminOnly>
                                <Layout>
                                    <Users />
                                </Layout>
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;