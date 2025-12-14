import { useEffect, useState } from 'react'

function App() {



  const [product, setProduct] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")

  

  async function LoadProduct() {
    setError(false)
    setLoading(true)
    try{
      const response = await fetch("https://fakestoreapi.com/products")
      const data = await response.json();
      setProduct(data);
      
      } catch {
      setError(true)
     }

     finally{
      setLoading(false)
     
    }
    
  }

 
  const filteredProduct = product.filter((p) => {
  const matchesSearch =
    search.trim() !== "" &&
    p.title.toLowerCase().includes(search.toLowerCase())

  const matchesCategory =
    category === "" || p.category === category

  return matchesSearch && matchesCategory
})



  useEffect(() =>{
    LoadProduct()
  },[])

  return (
   <div>
    <h1>Product Viewer</h1>
    <input
    value={search}
    onChange={(e) =>  setSearch(e.target.value)}
    type='search'
    placeholder='Enter Product'/>

    <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}>
       <option value="">All categories</option>
  <option value="electronics">Electronics</option>
  <option value="jewelery">Jewelery</option>
  <option value="men's clothing">Men's clothing</option>
  <option value="women's clothing">Women's clothing</option>
    </select>
  
    {loading && <p>Loading...</p>}
    {error && <p>Error Loading Product</p>}

    <ul>
      {filteredProduct.map((product) => (
        <li key={product.id}>
          {product.title} - {product.price}
        </li>
      ))}
    </ul>
   </div>
  );
}

export default App;
