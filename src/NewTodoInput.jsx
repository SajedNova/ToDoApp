


export default function NewTodoInput({AddNewTodo}) {
    return (
        <div className="relative">
            <input type="text" placeholder="What needs to be done today?"
                className="w-full px-2 py-3 border rounded outline-none border-grey-600"
                onKeyDown={(event) => {
                    let value = event.target.value
                    if (event.key === 'Enter' && value != '') {
                        AddNewTodo(value)
                        event.target.value = ''
                    }

                }} />
        </div>
    )
}