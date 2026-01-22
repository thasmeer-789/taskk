import {useState} from 'react'

function Todo() {

    const [text, setText]=useState("")
    const [list, setList]=useState([])
    const [editId, setEditId]=useState(null);
    const [removed, setRemoved]=useState([]);

    const addItems = () => {
        if(text.trim() === "") return;

        if (editId !== null) {
            setList(
                list.map(item => 
                    item.id === editId ? { ...item, text} : item
                )

            );
            setEditId(null);
        }
        else{
            setList([...list,{id : Date.now(),text}])
        }
        setText("")
    };

    const deleteItem = (item) => {
        setList(prev => prev.filter(task => task.id !== item.id))
        setRemoved(prev => [...prev,item])
    }


    const editItem = (item) => {
        setText(item.text);
        setEditId(item.id);
    }

    const handleUndo = (item) => {
        setRemoved(prev => prev.filter(task => task.id !== item.id))
        setList(prev => [...prev, item])
    }



  return (

    <>
    <input
    type="text"
    value={text}
    onChange={(e) => setText(e.target.value)}
    />
    <button onClick={addItems}>ADD</button>
    <ul>
        {list.map((item) => 
            <li key={item.id}>{item.text}
            <button onClick={()=>deleteItem(item)}>Remove</button>
            <button onClick={() =>editItem(item)}>Edit</button>
            </li>
        )}
    </ul>
   <div>
    <h2>Deleted items</h2>
    <ul>
        {removed.map(item => 
            <li key={item.id}>
                {item.text}
                <button onClick={()=>handleUndo(item)}>Undo</button>
            </li>
        )}
    </ul>
   </div>
    </>
  )
}

export default Todo