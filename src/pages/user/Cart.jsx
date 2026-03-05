import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import lightEmpty from "../../assets/lighttheme_emptycart.jpg";
import darkEmpty from "../../assets/darktheme_emptycart.jpg";
import styled from "styled-components";
import { CartContext } from "../../context/CartContext";
import {  FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  padding: 40px;
  @media (max-width: 768px){
  padding:10px;
  
  }

`;
const Button = styled.button`
  padding: 10px 10px;
  background: ${({ theme }) => theme.primary};
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
`;
const EmptyCartTitle = styled.h2`
  text-align: center;
  margin-top:10px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  padding-bottom: 15px;
`;

const Image = styled.img`
  width: 80px;
`;

const QuantityBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const IconBtn = styled.div`
  cursor: pointer;
`;

const Cart = () => {
  const { cartItems, updateQuantity, removeItem } =
    useContext(CartContext);
   const { darkMode } = useContext(ThemeContext);
   const navigate = useNavigate();

  const total = cartItems.reduce(
    (acc, item) => acc + item.book.price * item.quantity,
    0
  );
  if (cartItems.length === 0) {
  return (
    <Container>
      <img
        src={darkMode ? darkEmpty : lightEmpty}
        style={{ maxWidth: "400px", margin: "auto", display: "block" }}
      />
      <EmptyCartTitle>Your Cart is EMPTY click the button to explore books <Button onClick={() => navigate("/books")}>Explore</Button></EmptyCartTitle>
      
    </Container>
  );
}

  return (
    <Container>
      <h2>Your Cart</h2>
  
      {cartItems.map(item => (
        <Item key={item._id}>
          <Image src={item.book.image} />
          <div>
            <h4>{item.book.title}</h4>
            <p>₹{item.book.price}</p>
          </div>

          <QuantityBox>
            quantity: {item.quantity}
          </QuantityBox>

          <IconBtn onClick={() => removeItem(item._id)}>
            <FiTrash2 />
          </IconBtn>
        </Item>
      ))}

      <h3>Total: ₹{total}</h3>
    </Container>
  );
};

export default Cart;