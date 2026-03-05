import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import API from "../../services/Api";
import Spinner from "../../components/common/Spinner";
import Toast from "../../components/common/Toast";

const Container = styled.div`
  padding:40px;
  display:flex;
  justify-content:center;

  @media(max-width:768px){
    padding:20px;
  }
`;

const Wrapper = styled.div`
  width:100%;
  max-width:650px;
`;

const Title = styled.h2`
  margin-bottom:25px;
`;

const Form = styled.form`
  display:flex;
  flex-direction:column;
  gap:15px;
`;

const Input = styled.input`
  width:100%;
  padding:12px;
  border-radius:6px;
  border:1px solid ${({theme})=>theme.border};
  box-sizing:border-box;
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.border};
  box-sizing: border-box;
`;

const TextArea = styled.textarea`
  width:100%;
  padding:12px;
  border-radius:6px;
  border:1px solid ${({theme})=>theme.border};
  box-sizing:border-box;
`;

const Button = styled.button`
  padding:12px;
  border:none;
  background:${({theme})=>theme.primary};
  color:white;
  border-radius:6px;
  cursor:pointer;
`;

const AdminUpdateBook = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [loading,setLoading] = useState(true);
  const [toast,setToast] = useState("");

  const [categories,setCategories] = useState([]);

  const [form,setForm] = useState({
    title:"",
    author:"",
    category:"",
    price:"",
    image:"",
    description:""
  });

  const [newCategory,setNewCategory] = useState("");

  useEffect(()=>{
    fetchBook();
    fetchCategories();
  },[]);

  const fetchBook = async () => {

    try{

      const { data } = await API.get(`/api/books/${id}`);

      setForm(data);
      setLoading(false);

    }catch(err){
      console.log(err);
    }

  };

  const fetchCategories = async () => {

    try{

      const { data } = await API.get("/api/books/categories");

      setCategories(data);

    }catch(err){
      console.log(err);
    }

  };

  const showToast = (msg)=>{
    setToast(msg);
    setTimeout(()=>setToast(""),2000);
  };

  const handleChange = (e)=>{

    setForm({
      ...form,
      [e.target.name]:e.target.value
    });

  };

  const handleSubmit = async (e)=>{

    e.preventDefault();

    try{

      const finalCategory =
        form.category === "new" ? newCategory : form.category;

      const updatedBook = {
        ...form,
        category:finalCategory
      };

      await API.put(`/api/books/${id}`,updatedBook);

      showToast("Book updated successfully");

      setTimeout(()=>{
        navigate("/admin/books");
      },1000);

    }catch(err){
      console.log(err);
    }

  };

  if(loading) return <Spinner/>

  return (

    <Container>

      {toast && <Toast message={toast}/>}

      <Wrapper>

        <Title>Update Book</Title>

        <Form onSubmit={handleSubmit}>

          <Input
            name="title"
            placeholder="Book Title"
            value={form.title}
            onChange={handleChange}
          />

          <Input
            name="author"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
          />

          <Select
            name="category"
            value={form.category}
            onChange={handleChange}
          >

            {categories.map(cat=>(
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}

            <option value="new">
              Add New Category
            </option>

          </Select>

          {form.category === "new" && (

            <Input
              placeholder="New Category Name"
              value={newCategory}
              onChange={(e)=>setNewCategory(e.target.value)}
            />

          )}

          <Input
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
          />

          <Input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
          />

          <TextArea
            rows="5"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <Button type="submit">
            Save Changes
          </Button>

        </Form>

      </Wrapper>

    </Container>

  );

};

export default AdminUpdateBook;