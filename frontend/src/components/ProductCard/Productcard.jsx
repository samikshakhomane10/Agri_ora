import "./ProductCard.css";


function ProductCard({ addToCart }) {


  const products = [

    {
      id:1,
      name:"Fresh Tomatoes",
      farmer:"Ramesh Patil",
      location:"Pune",
      price:"₹40/kg",
      rating:"⭐ 4.8",
      image:"https://cdn-icons-png.flaticon.com/512/135/135620.png"
    },


    {
      id:2,
      name:"Organic Wheat",
      farmer:"Suresh Jadhav",
      location:"Satara",
      price:"₹60/kg",
      rating:"⭐ 4.7",
      image:"https://cdn-icons-png.flaticon.com/512/765/765560.png"
    },


    {
      id:3,
      name:"Fresh Apples",
      farmer:"Amit Shinde",
      location:"Nashik",
      price:"₹120/kg",
      rating:"⭐ 4.9",
      image:"https://cdn-icons-png.flaticon.com/512/415/415682.png"
    },


    {
      id:4,
      name:"Green Vegetables",
      farmer:"Rahul More",
      location:"Kolhapur",
      price:"₹50/kg",
      rating:"⭐ 4.6",
      image:"https://cdn-icons-png.flaticon.com/512/2329/2329865.png"
    }

  ];



  return (

    <section id="products" className="products">


      <h2>
        Fresh Farmer <span>Products</span>
      </h2>


      <p className="product-desc">
        Buy fresh products directly from farmers
      </p>



      <div className="product-container">


        {
          products.map((item)=>(


            <div className="product-card" key={item.id}>


              <img 
                src={item.image}
                alt={item.name}
              />



              <h3>
                {item.name}
              </h3>



              <p>
                👨‍🌾 {item.farmer}
              </p>



              <p>
                📍 {item.location}
              </p>



              <h4>
                {item.price}
              </h4>



              <span>
                {item.rating}
              </span>



              <button
  onClick={() => {
    alert("Product Added");
    addToCart(item);
  }}
>

                Add To Cart

              </button>



            </div>


          ))
        }


      </div>


    </section>

  );

}


export default ProductCard;