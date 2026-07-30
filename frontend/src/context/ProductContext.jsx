import { createContext, useState } from "react";


export const ProductContext = createContext();



function ProductProvider({ children }) {


  const [products, setProducts] = useState([]);



  const addProduct = (product) => {

    setProducts((previousProducts) => [

      ...previousProducts,
      product

    ]);

  };



  const deleteProduct = (id) => {

    setProducts((previousProducts) =>

      previousProducts.filter(
        (product) => product.id !== id
      )

    );

  };



  return (

    <ProductContext.Provider

      value={{
        products,
        addProduct,
        deleteProduct
      }}

    >

      {children}

    </ProductContext.Provider>

  );

}


export default ProductProvider;