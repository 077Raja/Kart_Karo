import { useState } from "react";
import { assets } from "../../assets/assets";
import "./Add.css";
import axios from "axios"
import { toast } from "react-toastify";

const Add = ({url}) => {

  const [image,setImage] = useState(false)
  const [data,setData] = useState({
    name:"",
    description:"",
    category:"Salad",
    price:""
  })

  const onChangeHandler = (event) =>{
      const name = event.target.name;
      const value = event.target.value;
      setData(data=>({...data,[name]:value}))
  }

  const onSubmitHandler = async (event) =>{
      event.preventDefault(); // after click submit then not load page
      const formData = new FormData();
      formData.append("name",data.name)
      formData.append("description",data.description)
      formData.append("price",Number(data.price))
      formData.append("category",data.category)
      formData.append("image",image)

      // http://localhost:4000/api/food/add backend part in foodRoute
      const response = await axios.post(`${url}/api/food/add`,formData);

      // if setdata success then reset form
      if(response.data.success){ 
          setData({
            name:"",
            description:"",
            category:"Salad",
            price:""
          })
          setImage(false) // setImage false means back in initial state
          toast.success(response.data.message)
      }
      else{
          console.log("Submission failed:", response.data.message);
      }

  }

  return (
    <div className='add'>
      <form className='flex-col' onSubmit={onSubmitHandler}>
        {/* Image Upload Section */}
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img src={image?URL.createObjectURL(image):assets.upload_area} alt="Upload Area" />
          </label>
          <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden required />
        </div>

        {/* Product Name Section */}
        <div className="add-product-name flex-col">
          <p>Product name</p>
          <input onChange={onChangeHandler} value={data.name} type="text" name="name" placeholder="Type here" required />
        </div>

        {/* Product Description Section */}
        <div className="add-product-description flex-col">
          <p>Product description</p>
          <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder="Write content here" required></textarea>
        </div>

        {/* Category and Price Section */}
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Product category</p>
            <select onChange={onChangeHandler} name="category" required>
              <option value="Salad">Salad</option>
              <option value="Rolles">Rolles</option>
              <option value="dessert">Dessert</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>

          {/* Price Input (assuming you want it here too) */}
          <div className="add-price flex-col">
            <p>Product price</p>
            <input onChange={onChangeHandler} value={data.price} type="number"name="price" placeholder="$20"required/>
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="add-btn">ADD</button>
      </form>
    </div>
  );
};

export default Add;
