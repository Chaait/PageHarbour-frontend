import { useContext } from "react";
import styled from "styled-components";
import { FavoriteContext } from "../../context/FavoriteContext";
import { FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import emptyFav from "../../assets/empty_fav.jpg";

const Container = styled.div`
  padding: 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
`;

const Card = styled.div`
  border: 1px solid ${({ theme }) => theme.border};
  padding: 10px;
  border-radius: 6px;
      @media (max-width: 768px) {
    height: 280px;
    width:180px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 75%;
  object-fit: cover;
   @media (max-width: 768px) {
    width: 100%;
    height:180px;
  }
`;
const Centere=styled.button`
display:flex;
justify-content:center;
background: ${({ theme }) => theme.background};
border:none;
`

const IconBtn = styled.div`
  cursor: pointer;
  margin-top: 10px;
`;

const Favorites = () => {
  const { favorites, removeFromFavorites } =
    useContext(FavoriteContext);

  const navigate = useNavigate();
  if (favorites.length === 0) {
  return (
    <Container>
      <img
        src={emptyFav}
        style={{ maxWidth: "400px", margin: "auto", display: "block" }}
      />
    </Container>
  );
}

  return (
    <Container>
      <h2>Your Favorites</h2>

      <Grid>
        {favorites.map(book => (
          <Card key={book._id}>
            <Centere>
            <Image
              src={book.image}
              onClick={() => navigate(`/books/${book._id}`)}
            /></Centere>
            <h4>{book.title}</h4>
            <p>₹{book.price}</p>

            <IconBtn onClick={() => removeFromFavorites(book._id)}>
              <FiTrash2 />
            </IconBtn>
          </Card>
        ))}
      </Grid>
    </Container>
  );
};

export default Favorites;