import { useEffect, useState } from "react"



export default function SlideBar({ counttAllTodos, constCompalatedTodos, setComplatedtodos, isOnline }) {
    const [percent, setPercent] = useState(0)
    useEffect(() => {

        setPercent(counttAllTodos === 0 ? 0 : (constCompalatedTodos / counttAllTodos) * 100)

    }, [counttAllTodos, constCompalatedTodos])

    

    return (
        <div>

            <div className="w-64 min-h-screen bg-white shadow-md p-4 flex flex-col">
                <div className="flex flex-col items-center mb-6">
                    <img src="../../img/0271bd0c-a3f5-4884-97cf-7c350665a3a9 (2).jfif" alt="User Avatar" className="rounded-full w-20 h-20 mb-2 object-cover" />
                    <span className="text-lg font-semibold">Sajed</span>
                    <p className="text-sm text-gray-500">
                        {isOnline ? 'Online' : 'Offline'}
                    </p>
                </div>


                <div className="mb-6">
                    <h3 className="text-gray-700 font-semibold mb-2">Filter Items</h3>
                    <ul className="space-y-2">
                        <li>
                            <button className="w-full text-left px-2 py-1 rounded hover:bg-purple-100 transition" onClickCapture={() => setComplatedtodos('All')}>All</button>
                        </li>
                        <li>
                            <button className="w-full text-left px-2 py-1 rounded hover:bg-purple-100 transition" onClickCapture={() => setComplatedtodos('Completed')}>Completed</button>
                        </li>
                        <li>
                            <button className="w-full text-left px-2 py-1 rounded hover:bg-purple-100 transition" onClickCapture={() => setComplatedtodos('Progress')}>In Progress</button>
                        </li>
                    </ul>
                </div>


                <div className="mb-6">
                    <h3 className="text-gray-700 font-semibold mb-2">Item Status    </h3>
                    <div className="flex justify-between text-sm text-gray-600 mb-2 flex-col">
                        <span className="mb-2">All : {counttAllTodos}</span>
                        <span>Pending : {constCompalatedTodos}</span>
                    </div>
                    <h3 className="text-gray-700 font-semibold mb-3 mt-4 ">Completed : </h3>
                    <div className="w-full bg-gray-200 rounded-full h-4">

                        <div className="bg-purple-600 h-4 rounded-full transition-all duration-500 flex items-center justify-center"
                            style={{ width: `${percent}%` }}>{percent.toFixed(0)}%</div>
                    </div>
                </div>

                <div className="mt-auto">
                    <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">Settings</button>
                </div>
            </div>

        </div>
    )
}