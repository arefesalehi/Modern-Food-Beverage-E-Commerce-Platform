import AllBreadCrumb from '@/components/modules/AllBreadCrumb/AllBreadCrumb'
import Detailbar from '@/components/modules/detailBar/Detailbar'
import FilterShop from '@/components/templates/shop/FilterShop'
import ShopSlider from '@/components/templates/shop/ShopSlider'
import React from 'react'
import menuModel from '@/models/menu'
import productModel from '@/models/product'
import Footer from '@/components/modules/footer/Footer'
import NewsLetter from '@/components/templates/products/NewsLetter'
import connectToDB from '@/configs/db'
const page = async () => {

  await connectToDB()
  const [menues, products] = await Promise.all([
    menuModel.find({}).lean(),
    productModel.find({}).lean(),
  ])


  return (
    <>
      <div className="w-full bg-black h-[100px]">
      </div>
      <Detailbar />
      <AllBreadCrumb route='فروشگاه' />
      <ShopSlider menues={menues} />
      <FilterShop products={products} />
      <NewsLetter />
      <Footer />





    </>
  )
}

export default page
