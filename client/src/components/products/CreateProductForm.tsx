import React from 'react'
import type { Product } from './types'

interface createProductProps {
    onCreate: (product: Product) => void
    onCancel: () => void
}

function CreateProductForm({onCreate, onCancel}: createProductProps) {
  return (
    <div>CreateProductForm</div>
  )
}

export default CreateProductForm