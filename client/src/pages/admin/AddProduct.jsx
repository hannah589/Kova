import { useState } from 'react';
import Button from '../../components/common/Button';
import styles from "./form.module.css";

export function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    category: "",
    price: "",
    salePrice: "",
    SKU: "",
    size: "",
    color: "",
    stock: "",
    description: "",
    image: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  function onChange(e) {
    //listen to value event change for each name 
    const { name, value } = e.target;

    //spread the previous data, create a new copy of the data and save into the formData state
    setFormData( prev => ({
      ...prev,
      [name]: value,
    }));
  }   
      
 

  //if user doesn't put a full price, it will auto correct e.g 2.1 = 2.10
  function handlePriceChange(e) {
    const { name, value } = e.target;

    if (value !== "") {
      onChange({
        target: {
          name,
          value: Number(value).toFixed(2),
        },
      });
    }
  }

  function onFileChange(e) {
    //upload one file at a time by setting files[0]. 
    //can set files, an array, to take a list of files
    const file = e.target.files[0];

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5MB.");
      return;
    }

    setFormData({
      ...formData,
      image: file,
    });
    setError("");
  }

  async function onSubmit(e) {
  e.preventDefault();

  console.log("HANDLE SUBMIT FIRED");


  try {
    setError("");
    setSuccess("");

  } catch (error) {
    console.error("File submission failed:", error);

    setError(error.response?.data?.errors);
  }
}


  return (
    <div className={styles.form}>

      <h2>Create New Product</h2>

      <form onSubmit={onSubmit}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name*</label>
            <input
              type="text"
              id="name"
              placeholder="Name"
              name="name"
              value={formData.name}
              onChange={onChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Gender*</label>
            <select name="gender" value={formData.gender} onChange={onChange}>
              <option value="">Select Gender</option>
              <option value="Mens">Mens</option>
              <option value="Womens">Womens</option>
              <option value="Unisex">Unisex</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Category*</label>
              <select name="category" value={formData.category} onChange={onChange}>
                <option value="">Select Category</option>
                <option value="Clothing">Clothing</option>
                <option value="Shoes">Footwear</option>
                <option value="Accessories">Accessories</option>
            </select>
          </div>

          <div className={styles.priceGroup}>
            <div className={styles.formGroup}>
              <label>Price*</label>
              <div className={styles.priceInput}>
                <span>$</span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={onChange}
                  min="0"
                  step="0.01"
                  onBlur={handlePriceChange}
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Sale Price</label>
              <div className={styles.priceInput}>
                <span>$</span>
                <input
                  type="number"
                  name="salePrice"
                  value={formData.salePrice}
                  onChange={onChange}
                  min="0"
                  step="0.01"
                  onBlur={handlePriceChange}
                />
              </div>
            </div>
          </div>


          <div className={styles.formGroup}>
            <label>SKU*</label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={onChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Size</label>
            <select name="size" value={formData.size} onChange={onChange}>
              {/*Drop down, make the first empty to */}
              <option value="">Select Size</option>
              <option value="XS">XS</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Color</label>
            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={onChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Stock*</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={onChange}
              min="0"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Description</label>
            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={onChange}
            />
          </div>

          <div className={styles.formGroup}>
            <h3>Product Image</h3>

            <input
              type="file"
              onChange={onFileChange}
            />

            <small>Maximum file size: 5MB</small>

          </div>
        </div>

        <div>
          {success && <p style={{ color: "green" }}>{success}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>

        <div className={styles.formActions}>
          <Button type="submit" className={styles.btnSuccess}>
          </Button>
        </div>

      </form>
    </div>
  )
}

