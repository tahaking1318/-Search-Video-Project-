const Card = (props) => {
  return (
   <div className="card-container"> 
    <div className="card">
        <img src={props.element.img} alt="" />
    </div>
        <div className="group">
            <h2>{props.element.title}</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, molestias voluptas rem enim voluptatem delectus aspernatur repudiandae non minus atque voluptatibus ex eum facere debitis animi quod deleniti, ipsam eligendi.</p>
            <button>Watch Now</button>
        </div>
   </div> 
  )
}
export default Card
