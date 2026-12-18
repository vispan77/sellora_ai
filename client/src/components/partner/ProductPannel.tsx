
import CreateProductForm from '../products/CreateProductForm'
import EditProductForm from '../products/EditProductForm';
import ProductList from '../products/ProductList'
import { useEffect, useState } from 'react';
import type { Product } from '../products/types';
import api from '@/utils/api';
import { toast } from 'sonner';
import type { RootState } from '@/redux/store/store';
import { useSelector } from 'react-redux';

type view = "list" | "create" | "edit"

function ProductPannel() {
  const [view, setView] = useState<view>("list");
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);

  const { partner } = useSelector((state: RootState) => state.user);

  console.log("partner detaild in the productPannnel", partner)

  const fetchAllPartnerProducts = async () => {
    try {
      setLoading(true);

      const response = await api.get("/product/all");

      console.log("fetch all product", response?.data?.data);

      if (response?.data?.success) {
        const products = response?.data?.data;
        setProducts(products ?? []);
      }

      setLoading(false);

    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  const goToList = () => {
    setView("list");
  }

  const handleCreateProduct = async (product: Product) => {
    try {
      setCreating(true);

      const response = await api.post("/product/create", product);

      if (response?.data?.success) {
        setProducts((previousProducts) => [...previousProducts, response?.data?.data])
      }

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

  useEffect(() => {
    fetchAllPartnerProducts();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent">

        </div>
      </div>
    )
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
            products={products}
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
