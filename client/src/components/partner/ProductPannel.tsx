
import CreateProductForm from '../products/CreateProductForm'
import EditProductForm from '../products/EditProductForm';
import ProductList from '../products/ProductList'
import { useEffect, useState } from 'react';
import type { Product } from '../products/types';
import api from '@/utils/api';
import { toast } from 'sonner';
import type { RootState } from '@/redux/store/store';
import { useSelector } from 'react-redux';
import ProfileCompleteNote from '../products/ProfileCompleteNote';

type view = "list" | "create" | "edit"

function ProductPannel() {
  const [view, setView] = useState<view>("list");
  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const { partner } = useSelector((state: RootState) => state.user);

  const isProfileComplete = () => {
    if (!partner) {
      return false
    }

    if (!partner.name?.trim()) {
      return false
    }

    if (!partner.partnerProfile?.slug?.trim()) {
      return false
    }

    if (!partner.partnerProfile?.bio?.trim()) {
      return false
    }

    const payment = partner?.paymentDetails;

    if (!payment) {
      return false;
    }

    if (!payment?.accountHolderName?.trim()) {
      return false;
    }

    if (payment?.method === "upi") {
      if (!payment?.upiId?.trim()) {
        return false;
      }
    }

    if (payment?.method === "bank") {
      if (!payment?.accountNumber?.trim()) {
        return false;
      }
    }

    if (!payment?.ifscCode?.trim()) {
      return false;
    }

    return true;

  }

  const profileComplete = isProfileComplete();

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

  const handleEditClick = async (product: Product) => {
    setSelectedProduct(product);
    setView("edit");
  }

  const handleEditProduct = async (updatedProduct: Product) => {
    try {
      setUpdating(true);

      const response = await api.patch(`/product/update/${updatedProduct._id}`, updatedProduct);

      if (response?.data?.success) {
        const updatedProduct = response?.data?.data;

        setProducts((previousProducts) => previousProducts.map((product) =>
          product._id === updatedProduct._id ? updatedProduct : product));

        goToList();
      }

      toast.success("Product is Updated Successfully");

      setUpdating(false);

    } catch (error) {
      console.log(error);
      toast.error("Failed to update product");
      setUpdating(false);
    }
  }


  const handleDeleteProduct = async (product: Product) => {
    const confirmedDelete = window.confirm(`Delete "${product.title}"? This action cannot be undone.`);
    if (!confirmedDelete) {
      return;
    }
    try {
      const response = await api.delete(`/product/delete/${product._id}`);

      if (response?.data?.success) {
        setProducts((previousProducts) => previousProducts.filter((p) => p._id !== product._id));
        goToList();
      }

      toast.success("Product is Deleted Successfully");
      
    } catch (error) {
      toast.error("Failed to delete product");
    }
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

  if (!profileComplete) {
    return (
      <ProfileCompleteNote />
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
            onEditClick={handleEditClick}
            onDeleteClick={handleDeleteProduct}
          />
        )
      }

      {
        view === "edit" && (
          selectedProduct && (
            <EditProductForm
              product={selectedProduct}
              onSave={handleEditProduct}
              onCancel={goToList}
              onDelete={handleDeleteProduct}
              loading={updating}
            />
          )
        )
      }

    </div>
  )
}

export default ProductPannel
