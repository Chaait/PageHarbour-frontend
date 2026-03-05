import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import API from "../../services/Api";
import Spinner from "../../components/common/Spinner";
import Toast from "../../components/common/Toast";
import Swal from "sweetalert2";

const Container = styled.div`
  padding: 40px;

  @media (max-width:768px){
    padding:20px;
  }
`;

const Wrapper = styled.div`
  display:flex;
  gap:40px;

  @media (max-width:768px){
    flex-direction:column;
  }
`;

const Image = styled.img`
  width:300px;
  border-radius:10px;
  @media (max-width: 768px) {
    width: 50%;
    height:30vh;
  }
`;

const Info = styled.div`
  display:flex;
  flex-direction:column;
  gap:12px;
`;

const Title = styled.h2``;

const Author = styled.p`
  font-weight:500;
`;

const Category = styled.p`
  font-style:italic;
`;

const Price = styled.p`
  font-size:18px;
  font-weight:bold;
`;

const Description = styled.p`
  line-height:1.6;
`;

const ButtonRow = styled.div`
  display:flex;
  gap:20px;
  margin-top:20px;
`;

const UpdateBtn = styled.button`
  padding:10px 20px;
  border:none;
  background:#4CAF50;
  color:white;
  border-radius:6px;
  cursor:pointer;
`;
const Centere=styled.button`
display:flex;
justify-content:center;
background: ${({ theme }) => theme.background};
border:none;
`
const DeleteBtn = styled.button`
  padding:10px 20px;
  border:none;
  background:#e53935;
  color:white;
  border-radius:6px;
  cursor:pointer;
`;

const AdminBookDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [book,setBook] = useState(null);
  const [toast, setToast] = useState("");
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    fetchBook();
  },[]);

  const fetchBook = async () => {

    try{

      const { data } = await API.get(`/api/books/${id}`);

      setBook(data);
      setLoading(false);

    }catch(err){
      console.log(err);
    }

  };

 const handleDelete = async () => {

  const result = await Swal.fire({
    title: "Are you sure?",
    text: "This book will be permanently deleted.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#e53935",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!"
  });

  if (!result.isConfirmed) return;

  try {

    await API.delete(`/api/books/${id}`);

    showToast("Book deleted successfully");

    setTimeout(() => {
      navigate("/admin/books");
    }, 1000);

  } catch (error) {

    Swal.fire(
      "Error",
      "Something went wrong while deleting.",
      "error"
    );

  }

};
    const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  if(loading) return <Spinner/>;

  return (

    <Container>
        {toast && <Toast message={toast} />}

      <Wrapper>
        <Centere>
          <Image src={book.image} alt={book.title}/>
        </Centere>

        <Info>

          <Title>{book.title}</Title>

          <Author>Author: {book.author}</Author>

          <Category>Category: {book.category}</Category>

          <Price>₹ {book.price}</Price>

          <Description>{book.description}</Description>

          <ButtonRow>

            <UpdateBtn
              onClick={()=>navigate(`/admin/update-book/${id}`,{ replace: true })}
            >
              Update Book
            </UpdateBtn>

            <DeleteBtn onClick={handleDelete}>
              Delete Book
            </DeleteBtn>

          </ButtonRow>

        </Info>

      </Wrapper>

    </Container>

  );
};

export default AdminBookDetails;