import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import AuthRedirect from "./components/routes/AuthRedirect";
import AdminRoute from "./components/routes/AdminRoute";
import AdminLayout from "./components/layout/AdminLayout";
import AdminBooks from "./pages/admin/AdminBooks";
import AdminBookDetails from "./pages/admin/AdminBookDetails";
import AdminUpdateBook from "./pages/admin/EditBook";
import AddBook from "./pages/admin/AddBook";


import Home from "./pages/user/Home";
import Books from "./pages/user/Books";
import BookDetails from "./pages/user/BookDetails";
import Cart from "./pages/user/Cart";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Favorites from "./pages/user/Favorites";
import NotFound from "./pages/NotFound.jsx";


function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route
          path="/login"
          element={
            <AuthRedirect>
              <Login />
            </AuthRedirect>
          }
        />

        <Route
          path="/register"
          element={
            <AuthRedirect>
              <Register />
            </AuthRedirect>
          }
        />

        {/* PROTECTED USER PAGES */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <Home />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/books"
          element={
            <ProtectedRoute>
              <Layout>
                <Books />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/books/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <BookDetails />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Layout>
                <Cart />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
  path="/favorites"
  element={
    <ProtectedRoute>
      <Layout>
        <Favorites />
      </Layout>
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/books"
  element={
    <AdminRoute>
      <AdminLayout>
        <AdminBooks />
      </AdminLayout>
    </AdminRoute>
  }
/>

<Route
  path="/admin/add-book"
  element={
    <AdminRoute>
      <AdminLayout>
        <AddBook />
      </AdminLayout>
    </AdminRoute>
  }
/>

<Route
  path="/admin/books/:id"
  element={
    <AdminRoute>
      <AdminLayout>
        <AdminBookDetails/>
      </AdminLayout>
    </AdminRoute>
  }
/>
<Route
  path="/admin/update-book/:id"
  element={
    <AdminRoute>
      <AdminLayout>
        <AdminUpdateBook/>
      </AdminLayout>
    </AdminRoute>
  }
/>
<Route path="*" element={<NotFound />} />

        </Routes>
    </BrowserRouter>
  );
}

export default App;
