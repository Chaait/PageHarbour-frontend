import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { FiPlus, FiMinus, FiHeart, FiShoppingCart } from "react-icons/fi";
import API from "../../services/Api";
import Spinner from "../../components/common/Spinner";
import Toast from "../../components/common/Toast";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { FavoriteContext } from "../../context/FavoriteContext";

const Container = styled.div`
  display: flex;
  padding: 50px;
  gap: 50px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 20px;
  }
`;

const Image = styled.img`
  width: 350px;
  border-radius: 8px;

  @media (max-width: 768px) {
    width: 50%;
    height:30vh;
  }
`;

const Details = styled.div`
  flex: 1;
`;

const Title = styled.h2`
  margin-bottom: 10px;
`;

const Author = styled.p`
  margin-bottom: 15px;
  opacity: 0.7;
`;

const Description = styled.p`
  margin-bottom: 20px;
  line-height: 1.6;
`;

const Price = styled.h3`
  margin-bottom: 20px;
`;

const QuantityWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
`;

const IconButton = styled.div`
  font-size: 20px;
  cursor: pointer;
  border: 1px solid ${({ theme }) => theme.border};
  padding: 5px;
  border-radius: 5px;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 20px;
`;

const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  background: ${({ theme }) => theme.primary};
  color: white;
  cursor: pointer;
`;
const Centere=styled.button`
display:flex;
justify-content:center;
background: ${({ theme }) => theme.background};
border:none;
`

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState("");
  const { addToCart } = useContext(CartContext);
  const { addToFavorites } = useContext(FavoriteContext);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const { data } = await API.get(`/api/books/${id}`);
      setBook(data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  if (loading) return <Spinner />;

  return (
    <>
      {toast && <Toast message={toast} />}

      <Container>
        <Centere>
          <Image src={book.image} />
        </Centere>

        <Details>
          <Title>{book.title}</Title>
          <Author>By {book.author}</Author>
          <Description>{book.description}</Description>
          <Price>₹{book.price}</Price>

          <QuantityWrapper>
            <IconButton onClick={() => qty > 1 && setQty(qty - 1)}>
              <FiMinus />
            </IconButton>

            <span>{qty}</span>

            <IconButton onClick={() => setQty(qty + 1)}>
              <FiPlus />
            </IconButton>
          </QuantityWrapper>

          <ButtonRow>
            <Button onClick={() => {
             addToCart(book._id, qty);
             showToast("Added to Cart");
             }}
            ><FiShoppingCart/> Add to cart</Button>

            <Button onClick={() => {
             addToFavorites(book._id);
             showToast("Added to Favorites");
             }}
            ><FiHeart /> Favorite</Button>
          </ButtonRow>
        </Details>
      </Container>
    </>
  );
};

export default BookDetails;