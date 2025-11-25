import { useEffect, useRef, useState } from "react";
import List from "./List";
import { v4 as uuidv4 } from 'uuid';
import NewTodoInput from "./NewTodoInput";

export default function Todos({ updateCountAllTodos, setConstCompalatedTodos, complatedtodos }) {
    const [items, setItems] = useState([

    ])   
    const [felteredItems, setFilteredItems] = useState([]);
    function DelateItem(todo) {
        const newItems = items.filter((item) => {
            return item.id != todo.id
        })

        setItems(newItems)

    }
    function checkedOrUncheckid(todo) {

        const newItems = items.map((item) => {
            if (todo.id === item.id) {
                item.status = !item.status
            }

            return item
        })
        setItems(newItems)


    }

    function updatetodo(todo, newTitle) {
        const newItems = items.map((item) => {
            if (todo.id === item.id) {
                item.title = newTitle
            }

            return item
        })

        setItems(newItems)
    }
    function AddNewTodo(value) {
        setItems([
            ...items,
            { id: uuidv4(), title: value, status: false },

        ])
        
    }
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('todo'))

        setItems(data)

        setFilteredItems(data)
    }, [])
    useEffect(() => {
        localStorage.setItem('todo', JSON.stringify(items))

        updateCountAllTodos(items.length)

        const finished = items.filter(i => i.status).length;

        setConstCompalatedTodos(finished)

        Filter(complatedtodos, items)

    }, [items])
    

    useEffect(() => {
        Filter(complatedtodos, items)

    }, [complatedtodos])
    function Filter(type, data) {
        if (type === 'All') {
            setFilteredItems(data)
        }
        else if (type === 'Completed') {
            setFilteredItems(data.filter((item) => item.status))
        }
        else if (type === 'Progress') {
            setFilteredItems(data.filter((item) => !item.status))
        }
    }
    return (
        <div className="bg-gray-100 w-full">
            <div className="flex items-center justify-center h-screen">
                <div className="w-full px-4 py-8 mx-auto shadow lg:w-1/3  bg-white">
                    <div className="flex items-center mb-6">
                        <h1 className="mr-6 text-4xl font-bold text-purple-600"> TO DO APP</h1>
                    </div>
                    <NewTodoInput AddNewTodo={AddNewTodo} />
                    <List items={felteredItems} DelateItem={DelateItem} checkedOrUncheckid={checkedOrUncheckid} updatetodo={updatetodo} />
                </div>
            </div>

        </div>
    )
}