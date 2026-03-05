import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 15px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
    @media (max-width: 768px) {
    height: 280px;
    width:180px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 6px;

  @media (max-width: 768px) {
    height: 180px;
    width:150px;
  }
`;

const Title = styled.h4`
  margin: 10px 0 5px 0;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
`;

const BookCard = ({ book }) => {
  const navigate = useNavigate();

  return (
    <Card onClick={() => navigate(`/books/${book._id}`)}>
      <Image src={book.image} alt={book.title} />
      <Title>{book.title}</Title>
      <InfoRow>
        <span>{book.author}</span>
        <span>₹{book.price}</span>
      </InfoRow>
    </Card>
  );
};

export default BookCard;