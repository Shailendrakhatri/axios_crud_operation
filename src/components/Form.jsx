import { useState } from "react";
import { postData, updateData } from "../API/PostAPi";
import { useEffect } from "react";

export const Form = ({data, setData, updateDataApi, setUpdateDataApi}) => {
    const [ addData, setAddData] = useState({
        title:"",
        body:""
    })


    useEffect(() =>{
        updateDataApi && setAddData({
            title:updateDataApi.title || "",
            body: updateDataApi.body  || "",

          })
    },[updateDataApi]);


    const isEmpty = !updateDataApi;

    const handleInputChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;

        setAddData((prev) => {
            return{
                ...prev,
                [name]: value,
            }
        })
    }
    const addPostData = async () => {
        try{
      const res = await  postData(addData);
      if(res.status === 201){
        setData([...data, res.data])
        setAddData({title:"", body: "" })
      }
    }catch(error){
        console.log(error);
    }
};
const updatePostData = async () => {
  try {
            const res = await updateData(updateDataApi.id, addData);
            if (res.status === 200) {
                setData((prev) => {
                    return prev.map((curElem) => {
                        return curElem.id === res.data.id ? res.data : curElem;
                    });
                });
                setAddData({ title: "", body: "" });
                setUpdateDataApi(null);
            }
        }catch({error}){
        console.log(error);

    }
}
    // form submission 
    const handleFormSubmit = (e) => {
        e.preventDefault();
        if(isEmpty) {
        addPostData();
        }else{
            updatePostData();
        }
    };
    return( <>
    <form onSubmit={handleFormSubmit} >
    <div>
        <label htmlFor="title"></label>
        <input 
            type="text"
            autoComplete="off"
            id="title"
            name="title"
            placeholder="Add Title"
            value={addData.title}
            onChange={handleInputChange}
            />
    </div>
    <div>
        <label htmlFor="body"></label>
        <input 
            type="text"
            autoComplete="off"
            id="body"
            name="body"
            placeholder="Add body"
            value={addData.body}
            onChange={handleInputChange}
            />
    </div>
    <button type="submit" value={isEmpty ? "Add" : "Edit"}>{isEmpty ? "Add" : " Edit"}</button>
        </form>
    </> 
    );
};