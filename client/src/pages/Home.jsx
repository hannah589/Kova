import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
//import { getAllProducts } from "../api/products";
import productAPI from "../api/productAPI";
import Button from "../components/common/Button";
import ProductCard from "../components/features/ProductCard";
import HeroSection from "../components/features/HeroSection";
import Container from "../components/common/Container";
import styles from "./Home.module.css";

function Home() {
  //State to hold all product data
  const [productsList, setProductsList] = useState([]);

  //mount products from api, when page mounts
  useEffect(() => {
    async function fetchAllProducts() {
      try{
        const res = await productAPI.getAllProducts();
        setProductsList(res.data);
        console.log(res.data);
      } catch (err) {
      console.log(err); 
    }
  }

    fetchAllProducts();
  }, []);

  return (
    <>
      <HeroSection
        kicker="Autumn / Winter Collection 2026"
        headline="Architectural silhouettes. Everyday form."
        description="Structured outerwear, relaxed tailoring, and everyday essentials crafted from considered fabrics and timeless materials, balancing architectural form with effortless wearability."
        image="https://res.cloudinary.com/i0vtn9ic/image/upload/v1795571725/717613a5-fa7e-49ae-8fd8-e726624c6a9a.jpg"
      />
      
      <section>
        <div className="headerSection">
          <span>NEW ARRIVALS</span>
          <h2>Autumn Winter 26</h2>
        </div>
        <Container>
          {/*Map through products state/array and show the first 4  */}
          {productsList.slice(0, 4).map((p) => (
            <Link
              to={`/products/${p.id}`}
              key={p.id}
            >
              <ProductCard image={p.image} name={p.name} price={p.price} />
            </Link>
          ))}
        </Container>
        <Link to="/shop">
          <div className={styles.btnContainer}>
            <Button>View All Products</Button>
          </div>
        </Link>
      </section>

      <section className={styles.shopWomensOrMens}>
        <Link to="/shop/womens">
          <div className="img_box">
            <img
              src="https://res.cloudinary.com/i0vtn9ic/image/upload/v1795568816/kova/products/ghrygdzieqhulocwej66.jpg"
              alt="Women's clothing"
              loading="lazy"
            />
            <Button className="btn">Shop Womens</Button>
          </div>
        </Link>
        <Link to="/shop/mens">
          <div className="img_box">
            <img
              src="https://res.cloudinary.com/i0vtn9ic/image/upload/v1795433411/kova/products/sd4drnn6c3rvrcfdqqes.jpg"
              alt="Men's collection"
              loading="lazy"
            />
            <Button className="btn">Shop Mens</Button>
          </div>
        </Link>
      </section>
    </>
  );
}

export default Home;
