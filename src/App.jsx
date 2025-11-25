import { useEffect, useState } from "react"
import Todos from "./todos"
import SlideBar from "./slideBar/SlideBar"


function App() {
    const [countAllTodos, setCountTodos] = useState(0)
    const [constCompalatedTodos, setConstCompalatedTodos] = useState(0)
    const [complatedtodos, setComplatedtodos] = useState('All')
    const [isOnline, setIsOnline] = useState(true)

    useEffect(() => {
        function userOnline() {
            setIsOnline(true)
        }
        function userOffline() {
            setIsOnline(false)
        }

        window.addEventListener('online', userOnline)
        window.addEventListener('offline', userOffline)
        return () => {
            window.removeEventListener('online', userOnline)
            window.removeEventListener('offline', userOffline)
        }
    }, [])
    return (
        <div className="flex">
            <SlideBar counttAllTodos={countAllTodos} constCompalatedTodos={constCompalatedTodos} setComplatedtodos={setComplatedtodos} isOnline={isOnline}/>
            <Todos updateCountAllTodos={setCountTodos} setConstCompalatedTodos={setConstCompalatedTodos} complatedtodos={complatedtodos} />


        </div>
    )
}

export default App
