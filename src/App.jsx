import { useState } from "react"
import Header from "./Components/Header"
import Input from "./Components/Input"
import data from  "./Components/data.json"
import Card from "./Components/Card"

const App = () => {
  const [search, setSearch] = useState("");
  let filteredVideos = data.filter(video => video.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <Header />
      
      <Input  value={search} onChange={setSearch} />
      <h2 className="heading">{filteredVideos.length} Videos</h2>
    
        {filteredVideos.map((elem,index) => 
         <Card key={index} element={elem} /> 
        
        )} 
        
      
  

    </>
  )
}
export default App
