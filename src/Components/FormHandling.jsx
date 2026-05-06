import { useState } from "react"

const FormHandling = () => {
    const [name, setName] = useState("");
  return (
    <>
    <div style={{ padding: "20px" }}>
      <h2>Enter Your Name</h2>

      <input type="text" placeholder="Type your name" value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Hello, {name}</h3>
    </div>
    </>
  )
}


export default FormHandling