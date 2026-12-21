import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
// if use Firebase on the client side:
// import { getAllProducts } from "../api/products";
import productAPI from "../api/productAPI";
import Container from "../components/common/Container";
import ProductCard from "../components/features/ProductCard";

function Products() {
  const navigate = useNavigate();
  // get the filter value from the URL
  const { filter } = useParams();
  // store products retrieved from the backend
  const [productsList, setProductsList] = useState([]);
  // store sort list for each option
  const [sortBy, setSortBy] = useState("featured");
 
  // fetch product data from API, when filter or navigate changes
  useEffect(() => {
    async function fetchAllProducts() {
      try {
        // get request 
        const res = await productAPI.getAllProducts();
        console.log(res.data)
        //store data in productList
        setProductsList(res.data);
      } catch (err) {
        console.log("Error fetching all products: ", err)
        // redirect user to server error page
        navigate("/500");
      }
    }
    // data arg, only if called already in another file

    fetchAllProducts();
  }, [filter, navigate]);


  // Filter 
  let filteredProducts = productsList;
  let heading = "Shop All";
  
  //create a date var for 30 days ago
  const thirtyDaysAgo = new Date();
  //set thirtyDaysAgo as = (today's date - 30 days)
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  //check url for new
  if (filter === "new") {
    //change heading to "New"
    heading = "New";

    //go through every product in the products array
    filteredProducts = productsList.filter(
      //converts the Firestore Timestamp object into javascript. seconds * 1000 = milliseconds
      (product) => new Date(product.createdAt._seconds * 1000) >= thirtyDaysAgo,
    );
  }

  if (filter === "sale") {
    heading = "Sale";
    filteredProducts = productsList.filter(
    (product) => product.salePrice > 0 
  );
  }

  if (filter === "mens") {
    heading = "Mens";
    filteredProducts = productsList.filter(
      (product) => product.gender === "Mens",
    );
  }

  if (filter === "womens") {
    heading = "Womens";
    filteredProducts = productsList.filter(
      (product) => product.gender === "Womens",
    );
  }

  // Get the actual product selling price, to take into account sale priced items
  function actualPrice(product) {
    return product.salePrice > 0
      ? product.salePrice
      : product.price;
  };

  // SORT: Copy of product list to make a new list 
  let sortedProducts = [...filteredProducts];

  switch (sortBy) {
    case "featured":
      sortedProducts = filteredProducts
        .filter((product) => product.isFeatured === true)
        .sort((a, b) => a.featuredOrder - b.featuredOrder);
      break;
  
    case "new-in":
      sortedProducts.sort(
        (a, b) =>
          new Date(b.createdAt._seconds * 1000) -
          new Date(a.createdAt._seconds * 1000)
      );
      break;

    case "best-selling":
      sortedProducts.sort(
        (a, b) => b.salesCount - a.salesCount
      );
    break;

    // localeCompare; compares 2 strings alphabetically
    case "name-asc":
      sortedProducts.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      break;

    case "name-desc":
      sortedProducts.sort((a, b) =>
        b.name.localeCompare(a.name)
      );
      break;

    case "price-asc":
      sortedProducts.sort((a, b) => actualPrice(a) - actualPrice(b));
      break;

    case "price-desc":
      sortedProducts.sort((a, b) => actualPrice(b) - actualPrice(a));
      break;

    default:
      break;
  }

  return (
    <>
      <section>
        <div className="headerSection">
        <h2>{heading}</h2>
        <div className="flex justify-between">
          <button>FILTER</button>

          <div>
            <label htmlFor="sort-select">Sort by: 
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="new-in">New In</option>
              <option value="best-selling">Best Selling</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>
      
        </div>
      </div>

        <Container>
          {sortedProducts.map((product) => (
            <Link
              to={`/products/${product.id}`}
              key={product.id}
              style={{ display: "block", width: "100%" }}
            >
              <ProductCard
                name={product.name}
                description={product.description}
                price={product.price}
                salePrice={product.salePrice}
                image={product.image}
              />
            </Link>
          ))}
        </Container>
      </section>
    </>
  );
}

export default Products;
