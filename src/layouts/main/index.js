import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./footer";
import NavBar from "./navbar";
import Home from "../../pages/home";
import About from "../../pages/about";
import Products from "../../pages/products";
import Contact from "../../pages/contact";
import ScrollTop from "./scrool/scroolTop";
import News from "../../pages/News";
import ProductDetail from "../../pages/News/productDetail";
import ProductCategoryDetail from "../../pages/products/productcategorydetail";
import UzunCubuk from "../../pages/products/productcategorydetail/uzuncubuk";
import KısaCubuk from "../../pages/products/productcategorydetail/kısacubuk";
import UrunDetay from "../../pages/UrunDetay";
import AdminPanel from "../../pages/admin";
import Login from "../../pages/login";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function MainLayout() {

    return (
        <div className="select-none" style={{ backgroundColor: "#fff" }}>
            <Router>
                <ScrollTop/>
                <div>
                    <NavBar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/products/uzuncubuk" element={<UzunCubuk/>}/>
                        <Route path="/products/kısacubuk" element={<KısaCubuk/>}/>
                        <Route path="/projects" element={<News />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/admin" element={
                          <ProtectedRoute>
                            <AdminPanel />
                          </ProtectedRoute>
                        } />
                        <Route path="/projects/:id" element={<ProductDetail/>}/>
                        <Route path="/urunler/:category/:size" element={<UrunDetay />} />
                    </Routes>
                    <Footer />
                </div>
            </Router>
        </div>
    )
}