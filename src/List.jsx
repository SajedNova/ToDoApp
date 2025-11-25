import Item from "./item";


export default function List ({items , DelateItem, checkedOrUncheckid ,updatetodo}){

    
    return (

        <ul className="list-reset">
            {items.map((item , index) => <Item key={index} todo={item} DelateItem={DelateItem} checkedOrUncheckid={checkedOrUncheckid} updatetodo={updatetodo}/>)}       
            
        </ul>
    )
}