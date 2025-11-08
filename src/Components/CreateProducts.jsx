import React, { use } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const CreateProducts = () => {
  const { user } = use(AuthContext);
  // const axiosInstance = useAxios();
  const axiosSecure = useAxiosSecure();
  const handleCreateAProduct = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const image = e.target.image.value;
    const price_min = e.target.price_min.value;
    const price_max = e.target.price_max.value;
    console.log(title, image, price_min, price_max);
    const newProduct = {
      title,
      image,
      price_min,
      price_max,
      email: user.email,
      seller_name: user.displayName,
    };

    axiosSecure.post("/products", newProduct).then((data) => {
      console.log("after secure call", data.data);
    });
  };

  return (
    <div className="lg:w-1/2 mx-auto">
      {" "}
      <form onSubmit={handleCreateAProduct}>
        <fieldset className="fieldset">
          <label className="label">name</label>
          <input type="text" className="input" name="title" />
          <label className="label">Image URL</label>
          <input type="text" name="image" className="input" />

          {/* bid amount */}
          <label className="label">Min Price</label>
          <input
            type="text"
            className="input"
            placeholder="Min Price"
            name="price_min"
          />

          <label className="label">Max Price</label>
          <input
            type="text"
            className="input"
            placeholder="max-price"
            name="price_max"
          />
          <button className="btn btn-neutral mt-4">add a product</button>
        </fieldset>
      </form>
    </div>
  );
};

export default CreateProducts;
