import UserPanelLayout from '@/components/layouts/UserPanelLayout'
import React from 'react'
import wishlistModel from '@/models/wishlist'
import productModel from '@/models/product'
import connectToDB from '@/configs/db'
import { authUser } from '@/utils/serverHelpers'
import UserPanelAlert from '@/components/modules/p-user/UserPanelAlert'
import { IoAlert } from 'react-icons/io5'
import Wishlistuserpanel from '@/components/templates/wishlists/Wishlistuserpanel'


const page = async () => {
  let wishes = []
  await connectToDB()
  const user = await authUser()

  if (user) {
    wishes = await wishlistModel
      .find({ user: user._id })
      .populate({ path: 'product', model: productModel })
      .lean()
    wishes = wishes.filter((wish) => wish.product)
  }

  return (
    <>
      <UserPanelLayout>
        <UserPanelAlert icon={<IoAlert className="text-white" />} title='لیست علاقه مندی ها' />


        {wishes.length > 0 && (
          <Wishlistuserpanel wishes={JSON.parse(JSON.stringify(wishes))} />
        )}

        {wishes.length === 0 && <div className="w-[98%] mr-5  m-auto h-[70px]  mt-60 text-white bg-red-800 text-xl flex justify-center items-center font-bold">
          محصولی به لیست علاقه مندی ها اضافه نشده است
        </div>}
      </UserPanelLayout>
    </>
  )
}

export default page
