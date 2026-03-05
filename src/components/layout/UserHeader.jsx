import { useState, useContext } from "react";
import styled from "styled-components";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiShoppingCart,
  FiHeart,
  FiMenu,
  FiLogOut,
  FiX
} from "react-icons/fi";
import logo from "../../assets/logo.png";
import ThemeToggle from "../common/ThemeToggle";
import {AuthContext} from '../../context/AuthContext'
import { ThemeContext } from "../../context/ThemeContext";
import { CartContext } from "../../context/CartContext";
import { FavoriteContext } from "../../context/FavoriteContext";

const HeaderWrapper = styled.header`
  height: 70px;
  background: ${({ theme }) => theme.card};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  position: relative;
`;

const Logo = styled.img`
  height: 45px;
  cursor: pointer;
  width:180px;
`;

const Nav = styled.nav`
  display: flex;
  gap: 30px;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const StyledLink = styled(NavLink)`
  position: relative;
  font-weight: 500;

  &.active::after {
    content: "";
    position: absolute;
    bottom: -6px;
    left: 0;
    width: 100%;
    height: 2px;
    background: ${({ theme }) => theme.primary};
  }
`;

const IconWrapper = styled.div`
  font-size: 20px;
  display: flex;
  align-items: center;
  gap: 5px;
`;

const LogoutButton = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
`;

const MobileIcon = styled.div`
  display: none;
  font-size: 24px;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;
const Badge = styled.span`
  position: absolute;
  top: -6px;
  right: -8px;
  background: red;
  color: white;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 50%;
`;

const Sidebar = styled.div`
  position: fixed;
  top: 0;
  right: ${({ open }) => (open ? "0" : "-250px")};
  width: 250px;
  height: 100vh;
  background: ${({ theme }) => theme.card};
  border-left: 1px solid ${({ theme }) => theme.border};
  transition: 0.3s ease;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 25px;
  z-index: 1000;
`;

const UserHeader = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { darkMode } = useContext(ThemeContext);
  const { cartItems } = useContext(CartContext);
  const { favorites } = useContext(FavoriteContext);
  const {logout}=useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <HeaderWrapper>
        <Logo src={logo} onClick={() => navigate("/")} />

        <Nav>
          <StyledLink to="/">Home</StyledLink>
          <StyledLink to="/books">Books</StyledLink>
          <StyledLink to="/cart">
            <IconWrapper>
              <FiShoppingCart />{cartItems.length > 0 && (
    <Badge>{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</Badge>)}
            </IconWrapper>
          </StyledLink>
          <StyledLink to="/favorites">
            <IconWrapper>
              <FiHeart /> {favorites.length > 0 && (
    <Badge>{favorites.length}</Badge>
  )}
            </IconWrapper>
          </StyledLink>
          <ThemeToggle />
          <LogoutButton onClick={handleLogout}>
            <FiLogOut /> Logout
          </LogoutButton>
        </Nav>

        <MobileIcon onClick={() => setSidebarOpen(true)}>
          <FiMenu />
        </MobileIcon>
      </HeaderWrapper>

      <Sidebar open={sidebarOpen}>
        <FiX onClick={() => setSidebarOpen(false)} style={{ cursor: "pointer" }} />
        <NavLink to="/" onClick={() => setSidebarOpen(false)}>Home</NavLink>
        <NavLink to="/books" onClick={() => setSidebarOpen(false)}>Books</NavLink>
        <NavLink to="/cart" style={{ position: "relative" }}>
        Cart
        {cartItems.length > 0 && (
    <Badge>{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</Badge>
  )}
</NavLink>
        <NavLink to="/favorites" style={{ position: "relative" }}>
  Favorite
  {favorites.length > 0 && (
    <Badge>{favorites.length}</Badge>
  )}
</NavLink>
<ThemeToggle />
        <div onClick={handleLogout} style={{ cursor: "pointer" }}>Logout</div>
      </Sidebar>
    </>
  );
};

export default UserHeader;