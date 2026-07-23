import { useState, useEffect } from "react";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:7000"

type uploadStatus = "uploading" | "idle" | "error" | "success"

export default function FileUploader(){
    const [file,setFile] = useState<File|null>(null)
    const [status,setStatus] = useState<uploadStatus>("idle")
    const [uploadProgress,setUploadProgress] = useState<number>(0)
    const [result,setResult] = useState<any>(null)
    const [mlOnline,setMlOnline] = useState<boolean>(false)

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
        setResult(null)

        try{
            const res = await axios.post(`${BACKEND_URL}/upload/upload-image`, formData , {
                onUploadProgress:(progressEvent)=>{
                    const percentCompleted = progressEvent.total ? Math.round((progressEvent.loaded*100)/progressEvent.total):0
                    setUploadProgress(percentCompleted)
                },
            })

            const data = res.data
            let confidence: number | null = null
            if (data && typeof data === 'object') {
              const raw = data.raw || data
              confidence = raw?.confidence ?? raw?.probability ?? raw?.score ?? null
            }

            setResult({ ...data, confidence })
            setStatus("success")
            setUploadProgress(100)
        }catch(err){
            console.error(err)
            setStatus("error")
            setUploadProgress(0)
        }
    }

    useEffect(() => {
        let active = true
        let intervalId: number | null = null

        const clearStatusInterval = () => {
            if (intervalId !== null) {
                window.clearInterval(intervalId)
                intervalId = null
            }
        }

        const checkMl = async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/ml-status`)
                if (!active) return

                const online = response.ok
                setMlOnline(online)

                if (online) {
                    if (intervalId === null) {
                        intervalId = window.setInterval(checkMl, 15000)
                    }
                } else {
                    clearStatusInterval()
                }
            } catch (err) {
                if (!active) return
                setMlOnline(false)
                clearStatusInterval()
            }
        }

        checkMl()
        return () => {
            active = false
            clearStatusInterval()
        }
    }, [])

    return(
        <div className="uploader-outer">
            <div className="uploader-card">
                <h1 className="uploader-title">Plant Disease Identifier</h1>
                <div className="ml-indicator">
                    <span className={`ml-status ${mlOnline ? "online" : "offline"}`}>
                        {mlOnline ? "ML backend is online" : "ML backend is offline"}
                    </span>
                </div>

                <div className="uploader-controls">
                    <input type="file" onChange={handleChange} className="file-input"/>
                    {
                        file && (status!="uploading") && <button className="btn" onClick={handleUpload}>Upload</button>
                    }
                </div>

                {
                    status==="uploading" && 
                    <div className="upload-progress">
                        <p>Uploading: {uploadProgress}%</p>
                    </div>
                }

                {
                    status==="error" && <p className="error">Upload failed</p>
                }

                {result && (
                    <div className="result-grid">
                        <div className="result-card">
                            <strong>Plant</strong>
                            <p>{result.plant || 'Unknown'}</p>
                        </div>
                        <div className="result-card">
                            <strong>Disease</strong>
                            <p>{result.disease || 'Unknown'}</p>
                        </div>
                        <div className="result-card info-card">
                            <strong>Info</strong>
                            <p>{result.info?.description || result.info?.name || 'No information available.'}</p>
                        </div>
                        <div className="result-card">
                            <strong>Confidence</strong>
                            <p>{result.confidence != null ? `${Math.round(result.confidence * 100)}%` : 'N/A'}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}