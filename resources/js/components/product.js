import React from "react";

// ✅ Product Inventory Manager Component
const Product = () => {
    const [products, setProducts] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [newProduct, setNewProduct] = React.useState({
        name: "",
        product_type: "other",
        description: "",
        quantity: "",
        price: "",
    });
    const [editingId, setEditingId] = React.useState(null);
    const [editProduct, setEditProduct] = React.useState({
        name: "",
        product_type: "other",
        description: "",
        quantity: "",
        price: "",
    });
    const [searchTerm, setSearchTerm] = React.useState("");

    const productTypes = [
        { value: "phone", label: "Phone" },
        { value: "laptop", label: "Laptop" },
        { value: "tablet", label: "Tablet" },
        { value: "accessories", label: "Accessories" },
        { value: "other", label: "Other" },
    ];

    // Load products on mount
    React.useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await window.axios.get("/api/products");
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
        setLoading(false);
    };

    const addProduct = async (e) => {
        e.preventDefault();
        if (!newProduct.name) {
            alert("Please fill in Product Name");
            return;
        }
        try {
            const response = await window.axios.post("/api/products", newProduct);
            setProducts([...products, response.data]);
            setNewProduct({ name: "", product_type: "other", description: "", quantity: "", price: "" });
            alert("Product added successfully!");
        } catch (error) {
            console.error("Error adding product:", error);
            alert("Error adding product: " + (error.response?.data?.message || error.message));
        }
    };

    const startEdit = (product) => {
        setEditingId(product.id);
        setEditProduct({
            name: product.name,
            product_type: product.product_type || "other",
            description: product.description || "",
            quantity: product.quantity,
            price: product.price,
        });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditProduct({ name: "", product_type: "other", description: "", quantity: "", price: "" });
    };

    const updateProduct = async (e) => {
        e.preventDefault();
        if (!editProduct.name) {
            alert("Please fill in Product Name");
            return;
        }
        try {
            const response = await window.axios.put(`/api/products/${editingId}`, editProduct);
            setProducts(products.map(p => p.id === editingId ? response.data : p));
            setEditingId(null);
            setEditProduct({ name: "", product_type: "other", description: "", quantity: "", price: "" });
            alert("Product updated successfully!");
        } catch (error) {
            console.error("Error updating product:", error);
            alert("Error updating product: " + (error.response?.data?.message || error.message));
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await window.axios.delete(`/api/products/${id}`);
                setProducts(products.filter(p => p.id !== id));
                alert("Product deleted successfully!");
            } catch (error) {
                console.error("Error deleting product:", error);
                alert("Error deleting product");
            }
        }
    };

    const getProductTypeLabel = (type) => {
        const typeObj = productTypes.find(t => t.value === type);
        return typeObj ? typeObj.label : "📦 Other";
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.product_type && p.product_type.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="app-container">
            {/* Header */}
            <header className="app-header">
                <div className="header-content">
                    <h1>📦 Product Inventory Manager</h1>
                    <p className="header-subtitle">Manage your product inventory efficiently</p>
                </div>
            </header>

            {/* Main Content */}
            <div className="app-content">
                {/* Add Product Section */}
                <section className="section add-product-section">
                    <div className="section-header">
                        <h2>➕ Add New Product</h2>
                    </div>

                    <form onSubmit={addProduct} className="product-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Product Name *</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="e.g., iPhone 15 Pro"
                                    value={newProduct.name}
                                    onChange={(e) =>
                                        setNewProduct({ ...newProduct, name: e.target.value })
                                    }
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="product_type">Product Type *</label>
                                <select
                                    id="product_type"
                                    value={newProduct.product_type}
                                    onChange={(e) =>
                                        setNewProduct({ ...newProduct, product_type: e.target.value })
                                    }
                                    required
                                >
                                    {productTypes.map((type) => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-group full-width">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                placeholder="Product description..."
                                value={newProduct.description}
                                onChange={(e) =>
                                    setNewProduct({ ...newProduct, description: e.target.value })
                                }
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="quantity">Quantity *</label>
                                <input
                                    id="quantity"
                                    type="number"
                                    value={newProduct.quantity}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setNewProduct({ ...newProduct, quantity: val === "" ? "" : parseInt(val) })
                                    }}
                                    required
                                    min="0"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="price">Price (₱) *</label>
                                <input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    value={newProduct.price}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setNewProduct({ ...newProduct, price: val === "" ? "" : parseFloat(val) })
                                    }}
                                    required
                                    min="0"
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary">
                            Add Product
                        </button>
                    </form>
                </section>

                {/* Edit Product Section */}
                {editingId && (
                    <section className="section edit-product-section">
                        <div className="section-header">
                            <h2>✏️ Edit Product #{editingId}</h2>
                        </div>

                        <form onSubmit={updateProduct} className="product-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="edit-name">Product Name *</label>
                                    <input
                                        id="edit-name"
                                        type="text"
                                        placeholder="e.g., iPhone 15 Pro"
                                        value={editProduct.name}
                                        onChange={(e) =>
                                            setEditProduct({ ...editProduct, name: e.target.value })
                                        }
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="edit-product_type">Product Type *</label>
                                    <select
                                        id="edit-product_type"
                                        value={editProduct.product_type}
                                        onChange={(e) =>
                                            setEditProduct({ ...editProduct, product_type: e.target.value })
                                        }
                                        required
                                    >
                                        {productTypes.map((type) => (
                                            <option key={type.value} value={type.value}>
                                                {type.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group full-width">
                                <label htmlFor="edit-description">Description</label>
                                <textarea
                                    id="edit-description"
                                    placeholder="Product description..."
                                    value={editProduct.description}
                                    onChange={(e) =>
                                        setEditProduct({ ...editProduct, description: e.target.value })
                                    }
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="edit-quantity">Quantity *</label>
                                    <input
                                        id="edit-quantity"
                                        type="number"
                                        value={editProduct.quantity}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setEditProduct({ ...editProduct, quantity: val === "" ? "" : parseInt(val) })
                                        }}
                                        required
                                        min="0"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="edit-price">Price (₱) *</label>
                                    <input
                                        id="edit-price"
                                        type="number"
                                        step="0.01"
                                        value={editProduct.price}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setEditProduct({ ...editProduct, price: val === "" ? "" : parseFloat(val) })
                                        }}
                                        required
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary">
                                    💾 Save Changes
                                </button>
                                <button type="button" onClick={cancelEdit} className="btn btn-danger">
                                    ✕ Cancel
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                {/* Products List Section */}
                <section className="section products-section">
                    <div className="section-header">
                        <h2>📋 Products List</h2>
                        <div className="search-box">
                            <input
                                type="text"
                                placeholder="🔍 Filter by name or type..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading">Loading products...</div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="no-products">
                            <p>No products found. Add your first product above!</p>
                        </div>
                    ) : (
                        <div className="table-wrapper">
                            <table className="products-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Type</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Description</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProducts.map((product) => (
                                        <tr key={product.id} className="product-row">
                                            <td className="id-cell">{product.id}</td>
                                            <td className="name-cell">
                                                <strong>{product.name}</strong>
                                            </td>
                                            <td className="type-cell">
                                                {getProductTypeLabel(product.product_type)}
                                            </td>
                                            <td className="price-cell">
                                                ₱{parseFloat(product.price).toFixed(2)}
                                            </td>
                                            <td className="quantity-cell">
                                                <span
                                                    className={`quantity-badge ${
                                                        product.quantity <= 5
                                                            ? "low"
                                                            : product.quantity <= 15
                                                            ? "medium"
                                                            : "high"
                                                    }`}
                                                >
                                                    {product.quantity}
                                                </span>
                                            </td>
                                            <td className="description-cell">
                                                {product.description || "—"}
                                            </td>
                                            <td className="actions-cell">
                                                <button
                                                    onClick={() => startEdit(product)}
                                                    className="btn btn-sm btn-primary"
                                                >
                                                    ✏️ Edit
                                                </button>
                                                <button
                                                    onClick={() => deleteProduct(product.id)}
                                                    className="btn btn-sm btn-danger"
                                                >
                                                    🗑️ Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <div className="products-summary">
                        <p>
                            Total Products: <strong>{filteredProducts.length}</strong>
                        </p>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="app-footer">
                <p>&copy; </p>
            </footer>
        </div>
    );
};

export default Product;
