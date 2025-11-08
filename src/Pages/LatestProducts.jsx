import React, { use } from "react";
import ProductsCard from "../Components/ProductsCard";

const LatestProducts = ({ LatestProductsPromise }) => {
  const products = use(LatestProductsPromise);
  console.log(products);
  return (
    <div>
      <h2 className="text-5xl text-center">
        Recent <span className="text-purple-400">Products</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductsCard key={product._id} product={product}></ProductsCard>
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;
