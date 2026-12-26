import React, { Component } from "react";
import { Switch, Route } from "react-router-dom";
import { ProtectedRoute } from "./protectedRoute.js";
import userInfo from "./services/userService.js";
import http from "./services/httpService.js";
import { apiUrl } from "./config.js";

import Navbar from "./components/utils/navbar.jsx";
import Footer from "./components/utils/footer.jsx";

import CategoryProducts from "./components/categoryProducts.jsx";
import ProductDetails from "./components/utils/productDetails.jsx";

import Home from "./components/home.jsx";
import Contact from "./components/contactUs.jsx";

import Signup from "./components/user/signup.jsx";
import AddUser from "./components/user/add-user.jsx";
import Signin from "./components/user/signin.jsx";
import Profile from "./components/user/profile.jsx";
import EditProfile from "./components/user/edit-profile.jsx";

import Dashboard from "./components/utils/dashboard.jsx";
import AllShops from "./components/shop/all-shops.jsx";
import AddShop from "./components/shop/add-shop.jsx";
import EditShop from "./components/shop/edit-shop.jsx";
import DeleteShop from "./components/shop/delete-shop.jsx";
import AllProducts from "./components/shop/all-products.jsx";
import EditShopProduct from "./components/shop/edit-product.jsx";

import MyProducts from "./components/product/my-products.jsx";
import AddNewProduct from "./components/product/add-product.jsx";
import EditProduct from "./components/product/edit-product.jsx";

import "./style.css";
import "jquery/dist/jquery";
import "popper.js/dist/popper";


class App extends Component {
  state = {
    user: "",
    valid: "",
  };

  async componentDidMount() {
    if (userInfo.hasToken()) {
      const { data } = await http.get(`${apiUrl}/user/profile`);
      this.setState({ user: data });
    } else {
      this.setState({ user: false });
    }
  }

  render() {
    const { user } = this.state;

    return (
      <React.Fragment>
        <Navbar user={user} />

        <Switch>
          <ProtectedRoute path="/my-shop/dashboard" component={Dashboard} />
          <ProtectedRoute path="/my-shop/all-shops" component={AllShops} />
          <ProtectedRoute path="/my-shop/add-new-shop" component={AddShop} />
          <ProtectedRoute path="/my-shop/edit-shop/:id" component={EditShop} />
          <ProtectedRoute
            path="/my-shop/delete-shop/:id"
            component={DeleteShop}
          />
          <ProtectedRoute
            path="/my-shop/all-products"
            component={AllProducts}
          />
          <ProtectedRoute
            path="/my-shop/edit-product/:id"
            component={EditShopProduct}
          />
          {/* <ProtectedRoute path="/my-shop/add-new-product" component={AddProduct} />
          <ProtectedRoute
          path="/my-shop/delete-product/:id"
          component={DeleteProduct}
        /> */}
          <Route
            path="/categories/:categoryUrl"
            component={CategoryProducts}
            exact
          />

          <ProtectedRoute path="/dashboard/my-profile" component={Profile} />
          <ProtectedRoute path="/dashboard/edit-profile" component={EditProfile} />
          <ProtectedRoute path="/dashboard" exact component={Dashboard} />

          <ProtectedRoute path="/product/my-products" component={MyProducts} />
          <ProtectedRoute
            path="/product/edit-product/:id"
            component={EditProduct}
          />
          <ProtectedRoute
            path="/product/add-product"
            component={AddNewProduct}
          />

          <Route
            path="/categories/:categoryUrl/product/:id"
            component={ProductDetails}
          />
          <Route path="/signin" component={Signin} />
          <Route path="/signup" component={Signup} />
          <ProtectedRoute path="/add-user" component={AddUser} />
          <Route path="/contact-us" component={Contact} />
          <Route path="/" exact component={Home} />
        </Switch>

        <Footer />
      </React.Fragment>
    );
  }
}

export default App;
