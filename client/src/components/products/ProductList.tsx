import React from 'react'
import type { Product } from './types'
import { Button } from '../ui/button'
import { Plus } from 'lucide-react'

interface ProductListProps {
    onCreateClick: () => void
    onEditClick: (product: Product) => void
    onDeleteClick: (product: Product) => void
    products: Product[]
}

function ProductList({ onCreateClick, onEditClick, onDeleteClick, products}: ProductListProps) {
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                    <p className="text-sm text-slate-400 mb-6">
                        Products &gt; All Products
                    </p>
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-90">
                        Products
                    </h1>
                    <p className="text-slate-500 mt-1 text-sm sm:text-base">
                        Manage your digital product and sell to the customer.
                    </p>
                </div>

                <Button onClick={onCreateClick} className="bg-indigo-600 hover:bg-indigo-700 gap-1.5 w-full sm:w-auto">
                    <Plus />
                    Create Product
                </Button>

            </div>

        </div>
    )
}

export default ProductList