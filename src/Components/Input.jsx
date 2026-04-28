const Input = ({value , onChange}) => {
  return (
    <div className="input-container">
    <input type="text"  placeholder="Search Videos"  value={value} onChange={(e) => {onChange(e.target.value)}} />
    </div>
  )
  
};
export default Input
