import { useEffect, useState } from "react";
import {deletePosts, getPost} from "../API/PostAPi";
import "../App.css";
import { Form } from "./Form";
export const Posts = () => {
    
    const [data, setData] = useState([])
    const [updateDataApi , setUpdateDataApi] = useState(null);

    const getPostData = async() => {
      const res =await getPost();
      console.log(res.data);
      setData(res.data);
     };
 

    useEffect(() => {
        getPostData();
    }, [])
     
    const handleDeletePost = async(id) => {
        try{
      const res = await deletePosts(id);
      if(res.status === 200){
        const newUpdatedPosts = data.filter((curPost) => {
            return curPost.id !== id;
        });
        setData(newUpdatedPosts)
      }
        }catch (error) {
            console.log(error);
        }
    }; 

    // update data 
    const handleUpdatePost = (curElem) => setUpdateDataApi(curElem);
  

    return(<>
    <section className="section-form">
            <Form 
            data={data} 
            setData={setData} 
            updateDataApi={updateDataApi}
            setUpdateDataApi={setUpdateDataApi}/>
    </section>
    <section className="section-post container">
        <ol className="grid grid-four--cols">
            {
                data.map((curElem) => {
                    const {id, body ,title} =curElem; 
                    return (
                        <li key={id}>
                            <p>Title:{title}</p>
                            <p>Body:{body}</p>
                            <button onClick={() => handleUpdatePost(curElem)} >Edit</button>
                            <button className="btn-delete"  onClick={() => handleDeletePost(id)}>Delete</button>
                        </li>
                    )
                })
            }
        </ol>

    </section>
    </>
    )
}