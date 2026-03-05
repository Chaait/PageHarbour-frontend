import { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import API from "../../services/Api";
import BookCard from "../../components/books/BookCard";
import Spinner from "../../components/common/Spinner";

const Container = styled.div`
  padding: 40px;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const Title = styled.h2`
  margin-bottom: 25px;
`;

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
  max-width: 400px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: 10px 12px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 6px;
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 25px;
`;

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, [search]);

  const fetchBooks = async () => {
    try {
      setLoading(true);

      const { data } = await API.get(`/api/books?search=${search}`);

      setBooks(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <Container>

      <Title>Manage Books</Title>

      <SearchWrapper>
        <FiSearch size={18} />
        <Input
          placeholder="Search book..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SearchWrapper>

      <Grid>
        {books.map((book) => (
          <div
            key={book._id}
            onClick={() => navigate(`/admin/books/${book._id}`,{ replace: true })}
          >
            <BookCard book={book} />
          </div>
        ))}
      </Grid>

    </Container>
  );
};

export default AdminBooks;