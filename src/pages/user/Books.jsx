import { useEffect, useState } from "react";
import styled from "styled-components";
import { FiSearch } from "react-icons/fi";
import { FaSortAmountDown } from "react-icons/fa";
import API from "../../services/Api";
import Spinner from "../../components/common/Spinner";
import BookCard from "../../components/books/BookCard";
import cover from "../../assets/books-cover.jpg";

const Banner = styled.img`
  width: 100%;
  height: 30%;
  object-fit: cover;
`;

const Container = styled.div`
  display: flex;
  padding: 40px;
  gap: 30px;
`;

const Sidebar = styled.div`
  width: 200px;
`;

const CategoryItem = styled.div`
  cursor: pointer;
  margin-bottom: 10px;
  font-weight: ${({ active }) => (active ? "600" : "400")};
`;

const ClearButton = styled.button`
  margin-top: 20px;
  padding: 5px 10px;
   @media (max-width: 768px) {
    margin-top:15px;
    padding:5px;
  }
`;

const Content = styled.div`
  flex: 1;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  gap: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.border};
  padding: 8px 12px;
  border-radius: 5px;
  width: 300px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  margin-left: 5px;
`;

const SortWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: flex-start;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
`;


const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, [category, search]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/api/books", {
        params: {
          category: category !== "All" ? category : "",
          search
        }
      });
      setBooks(data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };
  useEffect(() => {
  fetchCategories();
}, []);

const fetchCategories = async () => {
  try {

    const { data } = await API.get("/api/books/categories");

    setCategories(["All", ...data]);

  } catch (error) {
    console.log(error);
  }
};

  const sortedBooks = [...books].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return 0;
  });

  return (
    <>
      <Banner src={cover} />

      <Container>
        <Sidebar>
          {categories.length > 0 && categories.map(cat => (
            <CategoryItem
              key={cat}
              active={cat === category}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </CategoryItem>
          ))}

          <ClearButton
            onClick={() => {
              setCategory("All");
              setSearch("");
              setSort("");
            }}
          >
            Clear Filters
          </ClearButton>
        </Sidebar>

        <Content>
          <TopBar>
            <SearchWrapper>
              <FiSearch />
              <SearchInput
                placeholder="Enter category or book name"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </SearchWrapper>

            <SortWrapper>
              <FaSortAmountDown />
              <select onChange={e => setSort(e.target.value)}>
                <option value="">Sort</option>
                <option value="low">Price: Low</option>
                <option value="high">Price: High</option>
              </select>
            </SortWrapper>
          </TopBar>

          {loading ? (
            <Spinner />
          ) : (
            <Grid>
              {sortedBooks.map(book => (
                <BookCard key={book._id} book={book} />
              ))}
            </Grid>
          )}
        </Content>
      </Container>
    </>
  );
};

export default Books;