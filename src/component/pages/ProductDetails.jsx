import React from 'react'
import ProductData from '../Data/ProductData'
import { useParams } from 'react-router'


export default function ProductDetails() {
    let {Pid} = useParams()
    let getMySingleProducts = ProductData.find((obj) => obj.id==Pid)
    console.log(getMySingleProducts)
  return (
    <div>ProductDetails</div>
  )
}

