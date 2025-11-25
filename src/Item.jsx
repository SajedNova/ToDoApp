import { useEffect, useState } from "react";
import EditIcon from "./Icons/EditIcon";
import RemoveIcon from "./Icons/RemoveIcon";



export default function Item({ todo, DelateItem, checkedOrUncheckid, updatetodo }) {
    const [editing, setEditing] = useState(false)
    
    return (
        <div className="">
            <li className="relative flex items-center justify-between px-2 py-6 border-b">

                {
                    editing
                        ? <div className="w-full flex items-center">
                            <input type="text" onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    updatetodo(todo, event.target.value)
                                    setEditing(false)
                                }
                            }} className="w-full border-gray-200 border rounded px-2 py-2.5" defaultValue={todo.title} onChange={(e) => { }} />
                            <RemoveIcon onClick={() => { setEditing(false) }} className={'ml-3 '} />
                        </div>

                        : <div className="flex items-center">
                            <div>
                                <input type="checkbox" checked={todo?.status} onChange={() => { checkedOrUncheckid(todo) }} className="" />
                                <p className={`inline-block mt-1 ml-2 text-gray-600  ${todo?.status ? 'line-through' : ''}`}>{todo?.title}</p>
                            </div>
                            <button type="button" className="absolute right-0 flex items-center space-x-1">
                                <EditIcon onClick={() => setEditing(true)} />
                                <RemoveIcon onClick={() => DelateItem(todo)} />
                            </button>
                        </div>
                }
            </li>

        </div>
    )
}