import FileUploader from "./components/FileUpload"

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

function App() {

  return (
    <>
      <button onClick={()=>{fetch(BACKEND_URL).then(res=>res.json()).then(data=>console.log(data)).catch(err=>console.log(err))}}>click me</button>
      <FileUploader/>
    </>
  )
}

export default App
