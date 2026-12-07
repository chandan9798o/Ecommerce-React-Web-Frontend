
import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function ProductApi() {

  let [product, setProduct] = useState([])
  let [category, setCategory] = useState([])

  // Product API
  let getProducts = () => {
    axios.get('https://dummyjson.com/products').then((res) => {
      let { products } = res.data
      setProduct(products)
    })
  }

  // Category API
  let getCategory = () => {
    axios.get('https://dummyjson.com/products/category-list').then((res) => {
      console.log(res.data)
      setCategory(res.data)
    })
  }

  useEffect(() => {
    getProducts()
    getCategory()
  }, [])

  return (
    <section className='py-10'>

      <h1 className='text-center font-bold text-4xl'>
        Our Product
      </h1>

      <div className='w-full max-w-[1320px] mx-auto mt-5 px-4 grid grid-cols-[20%_auto] gap-5'>

        <aside className='border rounded-lg'>
          <h3 className='text-xl font-bold text-slate-900 mt-2 ml-4 '>
            Category
          </h3>

          <ul className='mt-2 ml-2 gap cursor-pointer  p-2'>
            {
              category.map((obj, index) => {
                return (
                  <li
                    className="relative w-fit cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-black after:transition-all after:duration-300 hover:after:w-full"
                    key={index}
                  >
                    {obj}
                  </li>
                )
              })
            }
          </ul>
        </aside>

        <article className='border rounded-lg grid grid-cols-4 gap-5'>

          {
            product.map((obj) => (
              <ProductCard1 data={obj} key={obj.id} />
            ))
          }

        </article>

      </div>
    </section>
  )
}

function ProductCard1({ data }) {

  let { title, price, description, thumbnail } = data

  return (
    <div className='shadow-lg'>

      <img src={thumbnail} alt={title} />

      <div className='p-3'>

        <h2 className='text-xl font-bold text-slate-900'>
          {title}
        </h2>

        <p>${price}</p>

        <p className='mt-3 text-sm leading-6 text-slate-600'>
          {description}
        </p>

      </div>
    </div>
  )
}
