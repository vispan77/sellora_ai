
import CreateProductForm from '../products/CreateProductForm'
import EditProductForm from '../products/EditProductForm';
import ProductList from '../products/ProductList'
import { useState } from 'react';
import type { Product } from '../products/types';

type view = "list" | "create" | "edit"

function ProductPannel() {
  const [view, setView] = useState<view>("list");

  const goToList = () => {
    setView("list");
  }

  const handleCreateProduct = async(product: Product) => {
    try{

    }catch(error){
      console.log(error);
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
