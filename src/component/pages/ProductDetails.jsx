import React from 'react'
import ProductData from '../Data/ProductData'
import { useParams } from 'react-router'


export default function ProductDetails() {
    let {pid} = useParams()
    let getMySingleProducts = ProductData.find((obj) => obj.id==pid)
    console.log(getMySingleProducts)
  return (
    <div>ProductDetails</div>
  )
}

