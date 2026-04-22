import React from 'react'
import Header from './componets/header/page'
import Home from './componets/home/page'
import Category from './componets/category/page'
import Product from './componets/product/page'
import  Footer from './componets/footer/page'

function page() {
  return (
    <>
      <Header/>
      <Home/>
      <Category/>
      <Product/>
      <Footer/>
    </>
  )
}

export default page
