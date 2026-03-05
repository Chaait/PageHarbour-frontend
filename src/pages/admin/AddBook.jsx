import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import API from "../../services/Api";
import Toast from "../../components/common/Toast";

const Container = styled.div`
  padding: 40px;
  display: flex;
  justify-content: center;

  @media (max-width:768px){
    padding:20px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 650px;
`;

const Title = styled.h2`
  margin-bottom: 25px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Row = styled.div`
  display:flex;
  gap:15px;

  @media(max-width:768px){
    flex-direction:column;
  }
`;

const Input = styled.input`
  flex:1;
  width:100%;
  padding:12px;
  border-radius:6px;
  border:1px solid ${({theme})=>theme.border};
  box-sizing:border-box;
`;

const Select = styled.select`
  flex:1;
  width:100%;
  padding:12px;
  border-radius:6px;
  border:1px solid ${({theme})=>theme.border};
  box-sizing:border-box;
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

const AddBook = () => {

  const navigate = useNavigate();

  const [categories,setCategories] = useState([]);
  const [toast,setToast] = useState("");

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
    fetchCategories();
  },[]);

  const fetchCategories = async () => {

    try{

      const { data } = await API.get("/api/books/categories");

      setCategories(data);

    }catch(err){
      console.log(err);
    }

  };

  const handleChange = (e)=>{

    setForm({
      ...form,
      [e.target.name]:e.target.value
    });

  };

  const showToast = (msg)=>{
    setToast(msg);
    setTimeout(()=>setToast(""),2000);
  };

  const handleSubmit = async (e)=>{

    e.preventDefault();

    try{

      const finalCategory =
        form.category === "new" ? newCategory : form.category;

      const newBook = {
        ...form,
        category:finalCategory
      };

      await API.post("/api/books",newBook);

      showToast("Book added successfully");

      setTimeout(()=>{
        navigate("/admin/books");
      },1000);

    }catch(err){
      console.log(err);
    }

  };

  return (

    <Container>

      {toast && <Toast message={toast}/>}

      <Wrapper>

        <Title>Add New Book</Title>

        <Form onSubmit={handleSubmit}>

          <Row>
            <Input
              name="title"
              placeholder="Book Title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <Input
              name="author"
              placeholder="Author"
              value={form.author}
              onChange={handleChange}
              required
            />
          </Row>

          <Row>

            <Select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >

              <option value="">Select Category</option>

              {categories.map(cat=>(
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}

              <option value="new">
                Add New Category
              </option>

            </Select>

            <Input
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              required
            />

          </Row>

          {form.category === "new" && (

            <Input
              placeholder="New Category Name"
              value={newCategory}
              onChange={(e)=>setNewCategory(e.target.value)}
              required
            />

          )}

          <Input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
            required
          />

          <TextArea
            rows="5"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <Button type="submit">
            Add Book
          </Button>

        </Form>

      </Wrapper>

    </Container>

  );

};

export default AddBook;