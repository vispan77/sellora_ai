
import CreateProductForm from '../products/CreateProductForm'
import EditProductForm from '../products/EditProductForm';
import ProductList from '../products/ProductList'
import { useState } from 'react';
import type { Product } from '../products/types';
import api from '@/utils/api';
import { toast } from 'sonner';

type view = "list" | "create" | "edit"

function ProductPannel() {
  const [view, setView] = useState<view>("list");
  const [creating, setCreating] = useState(false);

  const goToList = () => {
    setView("list");
  }

  const handleCreateProduct = async (product: Product) => {
    try {
      setCreating(true);

      const response = await api.post("/product/create", product);

      console.log(response?.data?.data);

      goToList();

      toast.success("Product is Created Successfully");

      setCreating(false);

    } catch (error) {
      console.log(error);
      toast.error("Failed to create order");
      setCreating(false);
    }
  }

  const handleEditProduct = async () => {
    alert("Edit")
  }


  const handleDeleteProduct = async () => {
    alert("delete");
  }

  return (
    <div className='min-h-screen bg-slate-50'>
      {
        view === "create" && (
          <CreateProductForm
            onCreate={handleCreateProduct}
            onCancel={goToList}
            loading={creating}
          />
        )
      }

      {
        view === "list" && (
          <ProductList
            onCreateClick={() => setView("create")}
            onEditClick={handleEditProduct}
            onDeleteClick={handleDeleteProduct}
          />
        )
      }

      {
        view === "edit" && (
          <EditProductForm />
        )
      }

    </div>
  )
}

export default ProductPannel
