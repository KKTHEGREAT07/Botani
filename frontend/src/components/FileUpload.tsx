import { useState } from "react";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

type uploadStatus = "uploading" | "idle" | "error" | "success"

export default function FileUploader(){
    const [file,setFile] = useState<File|null>(null)
    const [status,setStatus] = useState<uploadStatus>("idle")
    const [uploadProgress,setUploadProgress] = useState<number>(0)

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        if(e.target.files){
            setFile(e.target.files[0])
        }
    }

    const handleUpload = async ()=>{

        const formData = new FormData()
        if(!file) return
        formData.append("file",file)

        setStatus("uploading")
        setUploadProgress(0)

        try{
            await axios.post(`${BACKEND_URL}/upload/upload-image`, formData , {
                headers:{
                    'Content-Type':'multipart/form-data'
                },
                onUploadProgress:(progressEvent)=>{
                    const percentCompleted = progressEvent.total ? Math.round((progressEvent.loaded*100)/progressEvent.total):0
                    setUploadProgress(percentCompleted)
                },
            }).then((res)=>{console.log(res.data)})

            setStatus("success")
            setUploadProgress(100)
        }catch(err){
            console.error(err)
            setStatus("error")
            setUploadProgress(0)
        }
    }

    return(
        <div>
            <input type="file" onChange={handleChange}/>
            <br/>
            {
                file && (status!="uploading") && <button onClick={handleUpload}>Upload</button>
            }
            {
                status==="uploading" && 
                <div>
                    <p>Upload: {uploadProgress}%</p>
                </div>
            }
            {
                status==="success" && <p>Upload Success</p>
            }
            {
                status==="error" && <p>Upload Fail</p>
            }
        </div>
    )
}