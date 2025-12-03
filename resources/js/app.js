require("./bootstrap");

import React from "react";
import { createRoot } from "react-dom/client";
import Product from "./components/product"; // ✅ Product component

// ✅ Mount React to the #app element in Blade
if (document.getElementById("app")) {
    const root = createRoot(document.getElementById("app"));
    root.render(
        <React.StrictMode>
            <Product />
        </React.StrictMode>
    );
}
