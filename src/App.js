import React, { Component } from "react";
import { Switch, Route } from "react-router-dom";
import { ProtectedRoute } from "./protectedRoute";
import userInfo from "./services/userService";
import http from "./services/httpService";
import config from "./config.json";

import Navbar from "./components/utils/navbar";
import Footer from "./components/utils/footer";

import CategoryProducts from "./components/categoryProducts";
import ProductDetails from "./components/utils/productDetails";

import Home from "./components/home";
import Contact from "./components/contactUs";

import Signup from "./components/user/signup";
import AddUser from "./components/user/add-user";
import Signin from "./components/user/signin";
import Profile from "./components/user/profile";
import EditProfile from "./components/user/edit-profile";

import Dashboard from "./components/utils/dashboard";

import MyProducts from "./components/product/my-products";
import AddNewProduct from "./components/product/add-product";
import EditProduct from "./components/product/edit-product";
import DeleteProduct from "./components/product/delete-product";

import Listings from "./components/listings/listings";
import ListingDetails from "./components/listings/listing-details";
import MyListings from "./components/listings/my-listings";
import ListingForm from "./components/listings/listing-form";
//import AllShops from "./components/shop/all-shops";
//import AddShop from "./components/shop/add-shop";
//import EditShop from "./components/shop/edit-shop";
//import DeleteShop from "./components/shop/delete-shop";
//import AllProducts from "./components/shop/all-products";
//import EditShopProduct from "./components/shop/edit-product";

//import MyProducts from "./components/product/my-products";
//import AddNewProduct from "./components/product/add-product";
//import EditProduct from "./components/product/edit-product";

import "./style.css";
import "./css/elsok-theme.css";
import "jquery/dist/jquery";
// import "popper.js/dist/popper";


class App extends Component {
  state = {
    user: "",
    valid: "",
  };

 /* async componentDidMount() {
    if (userInfo.hasToken()) {
      const { data } = await http.get(`${config.apiUrl}/user/profile`);
      this.setState({ user: data });
    } else {
      this.setState({ user: false });
    }
  }
*/
  render() {
    const { user } = this.state;

    return (
      <React.Fragment>
        <Navbar user={user} />

        <Switch>
          <ProtectedRoute path="/my-shop/dashboard" component={Dashboard} />
          <ProtectedRoute path="/dashboard" component={Dashboard} />
          <ProtectedRoute path="/product/my-products" component={MyProducts} />
          <ProtectedRoute path="/product/add-product" component={AddNewProduct} />
          <ProtectedRoute path="/product/edit-product/:id" component={EditProduct} />
          <ProtectedRoute path="/product/delete-product/:id" component={DeleteProduct} />
          <ProtectedRoute path="/my-listings/new" component={ListingForm} />
          <ProtectedRoute path="/my-listings/:id/edit" component={ListingForm} />
          <ProtectedRoute path="/my-listings" component={MyListings} />

          <Route path="/listings/:id" component={ListingDetails} />
          <Route path="/listings" component={Listings} />
          <Route path="/add-user" component={AddUser} />
          <Route path="/categories/:categoryUrl/product/:id" component={ProductDetails} />
          <Route path="/categories/:categoryUrl" component={CategoryProducts} />
         
         
         
          {/* <ProtectedRoute path="/my-shop/add-new-product" component={AddProduct} />
          <ProtectedRoute
          path="/my-shop/delete-product/:id"
          component={DeleteProduct}
        /> */}
         

         

         
         
         

         
          <Route path="/signin" component={Signin} />
          <Route path="/signup" component={Signup} />
         
          <Route path="/contact-us" component={Contact} />
          <Route path="/" exact component={Home} />
        </Switch>

        <Footer />
      </React.Fragment>
    );
  }
}

export default App;
