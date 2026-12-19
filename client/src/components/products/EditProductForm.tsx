import React from 'react'
import type { Product } from './types'


interface EditProductFormProps {
  product: Product;
  onSave: (product: Product) => void;
  onDelete: (product: Product) => void;
  onCancel: () => void;
}

function EditProductForm({ product, onSave, onDelete, onCancel }: EditProductFormProps) {
  return (
    <div>

    </div>
  )
}

export default EditProductForm