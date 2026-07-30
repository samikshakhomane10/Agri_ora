import "./FarmerCard.css";


function FarmerCard(){

  const farmers = [

    {
      id:1,
      name:"Ramesh Patil",
      location:"Pune, Maharashtra",
      experience:"10 Years Experience",
      rating:"⭐ 4.8",
      image:"https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
    },


    {
      id:2,
      name:"Suresh Jadhav",
      location:"Satara, Maharashtra",
      experience:"8 Years Experience",
      rating:"⭐ 4.7",
      image:"https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
    },


    {
      id:3,
      name:"Amit Shinde",
      location:"Nashik, Maharashtra",
      experience:"12 Years Experience",
      rating:"⭐ 4.9",
      image:"https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
    }

  ];



  return(

    <section id="farmers" className="farmers">


      <h2>
        Our Trusted <span>Farmers</span>
      </h2>


      <p>
        Connect directly with experienced farmers
      </p>



      <div className="farmer-container">


        {
          farmers.map((farmer)=>(


            <div className="farmer-card" key={farmer.id}>


              <img 
              src={farmer.image}
              alt={farmer.name}
              />


              <h3>
                {farmer.name}
              </h3>


              <p>
                📍 {farmer.location}
              </p>


              <p>
                🌱 {farmer.experience}
              </p>


              <h4>
                {farmer.rating}
              </h4>


              <button>
                Contact Farmer
              </button>


            </div>


          ))
        }


      </div>


    </section>

  );

}


export default FarmerCard;