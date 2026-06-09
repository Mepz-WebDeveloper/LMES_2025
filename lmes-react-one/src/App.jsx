import React, { Suspense, useContext, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import ButtonNew, { LoginForm } from "./Button";
import UserCard from "./UserCard";
import ProductList from "./ProductList";
import ProductListTwo from "./ListTwo";
import Counter from "./Counter";
import Product from "./Product";
import imgOne from "./assets/Phone_1.avif";
import imgTwo from "./assets/Phone_2.avif";
import imgThree from "./assets/Phone_3.avif";
import imgFour from "./assets/Phone_4.avif";
import Form from "./Form";
import Drawer from "./Drawer";
import ResponsiveAppBar from "./AppData";
import Header from "./header";
import Footer from "./Footer";
import Home from "./Home";
import { Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import ProductDetail from "./ProductDetail";
import ProductDetailMUI from "./ProductDetailMUI";
import { LoginContext } from "./Context/LoginContext";
import ProductCard from "./ProductCard";
import Chart from "./Chart";
import { Skeleton } from "@mui/material";
import YouTube from "./Skeleton";
import Garnments from "./Garments";
import Pant from "./Pant";
import Shirt from "./Shirt";
import Tshirt from "./Tshirt";
import Contact from "./Contact";
import MyOrders from "./MyOrder";
import OrderDetails from "./OrderDetails";

const HomeLazy = React.lazy(() => {
  return new Promise((resolve) => {
    resolve(import("./Home"));
  });
});
const DrawerLazy = React.lazy(() => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(import("./Drawer"));
    }, 5000);
  });
});
function App() {
  const [count, setCount] = useState(0);
  const { isLoggedIn } = useContext(LoginContext);
  const Products = [
    {
      img: imgOne,
      name: "Iphone 16 pro ",
      describtion: "Latest Flaship Smartphone",
      price: 99999,
      onSale: true,
    },
    {
      img: imgTwo,
      name: "MacBook Air M3",
      describtion: "Lightweight performance laptop",
      price: 89990,
      onSale: false,
    },
    {
      img: imgThree,
      name: "AirPods Pro 2",
      describtion: "Noise cancelling earbuds",
      price: 19990,
      onSale: true,
    },
    {
      img: imgFour,
      name: "iPad Pro",
      describtion: "12.9 M4 tablet",
      price: 99990,
      onSale: false,
    },
  ];
  const onLoginClick = () => {
    console.log("Logged In");
  };
  const onRefreshClick = () => {
    window.location.reload();
  };

  const onReloadClick = () => {
    console.log("On reload click");
  };
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <>
                <Suspense fallback={<YouTube />}>
                  <DrawerLazy />
                  <HomeLazy />
                </Suspense>
              </>
            ) : (
              <Form />
            )
          }
        />
        {isLoggedIn && (
          <>
            <Route path="/Header" element={<Header />} />
            <Route path="/Footer" element={<Footer />} />

            <Route path="/Counter" element={<Counter />} />

            <Route
              path="/ProductOne"
              element={<Product products={Products} />}
            />
            <Route
              path="/ProductTwo"
              element={<ProductList products={Products} />}
            />
            <Route
              path="/ProductThree"
              element={<ProductListTwo products={Products} />}
            />
            <Route
              path="/ButtonOne"
              element={
                <ButtonNew buttonName={"Login"} onButtonClick={onLoginClick} />
              }
            />
            <Route
              path="/ButtonTwo"
              element={
                <ButtonNew
                  buttonName={"Refresh"}
                  onButtonClick={onRefreshClick}
                />
              }
            />
            <Route
              path="/ButtonThree"
              element={
                <ButtonNew
                  buttonName={"Reload"}
                  onButtonClick={onReloadClick}
                />
              }
            />
            <Route
              path="/UserCard"
              element={
                <UserCard
                  name={"Naveenraj"}
                  work={"Software Developer"}
                  salary={15000}
                  age={35}
                />
              }
            />
            <Route path="/Form" element={<LoginForm />} />
            <Route Path="/ResponsiveAppBar" element={<ResponsiveAppBar />} />
            <Route path="/ProductDetail" element={<ProductDetail />} />
            <Route path="/ProductDetailMUI" element={<ProductDetailMUI />} />
            <Route path="/ProductCard" element={<ProductCard />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/Chart" element={<Chart />} />
            <Route path="/Skeleton" element={<YouTube />} />
            <Route path="/Garments" element={<Garnments />} />
            <Route path="/Pant" element={<Pant />} />
            <Route path="/Shirt" element={<Shirt />} />
            <Route path="/Tshirt" element={<Tshirt />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Order" element={<MyOrders />} />
            <Route path="/OrderConfirmation" element={<OrderDetails />} />
          </>
        )}
      </Routes>
      {isLoggedIn && (
        <>
          <Drawer />
          {/* <Counter /> */}
        </>
      )}
      {/* <Header />
      <Form />
      <ResponsiveAppBar />
      <ButtonNew buttonName={"Login"} onButtonClick={onLoginClick} />
      <ButtonNew buttonName={"Refresh"} onButtonClick={onRefreshClick} />
      <ButtonNew buttonName={"Reload"} onButtonClick={onReloadClick} />
      <UserCard
        name={"Naveenraj"}
        work={"Software Developer"}
        salary={15000}
        age={35}
      />
      <ProductList products={Products} />
      <ProductListTwo products={Products} />
      <Product products={Products} />
      <Counter />
      <LoginForm />
      <Footer /> */}
    </>
  );
}

export default App;
