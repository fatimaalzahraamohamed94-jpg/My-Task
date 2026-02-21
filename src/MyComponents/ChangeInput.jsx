import React,{useState} from 'react'

const ChangeInput = () => {
    const [name ,setName] = useState("")
    const change = (e) => {
        setName(e.target.value);
    };
  return (
    
    <div>
<form>
    <input type="text" placeholder='write your name' onChange={change} />
</form>
      <p>{name}</p>
    </div>
  )
}

export default ChangeInput
