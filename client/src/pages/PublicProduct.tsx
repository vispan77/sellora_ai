import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import useGetAllPublicData from '@/hooks/useGetAllPublicData';
import type { RootState } from '@/redux/store/store';
import { AlertTriangle, ShoppingCart, Sparkles } from 'lucide-react';
import React from 'react'
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import logo from "../assets/logo.png"
import { CategoryThumbnail, PRODUCT_TYPE_META } from '@/components/products/ProductMetaType';
import { Badge } from '@/components/ui/badge';

function PublicProduct() {
  useGetAllPublicData();

  const navigate = useNavigate();

  const slug = useParams<{ slug: string }>();

  const { allPublicPartners, allPublicProducts } = useSelector((state: RootState) => state.public);

  const product = allPublicProducts.find((product) => product.slug === slug);

  const creator = product ? allPublicPartners.find((partner) => partner._id === product.partnerId) : null;

  const isProductAvailable = !!product && !!creator && creator.isActive === true;



  if (!isProductAvailable) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <Card className="w-full max-w-md shadow-sm">
          <CardHeader className="text-center">
            <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-50">
              <AlertTriangle className="w-7 h-7 text-amber-600" />
            </div>

            <CardTitle className="text-xl">
              Product Unavailable
            </CardTitle>

            <CardDescription className="mt-2">
              This product or its creator is currently unavailable.
              Please explore other products on SelloraAI.
            </CardDescription>

            <Button
              onClick={() => navigate("/")}
              className="mt-6 bg-indigo-600 hover:bg-indigo-700"
            >
              Back to Marketplace
            </Button>

          </CardHeader>
        </Card>
      </div>
    );
  }

  const typeMeta = PRODUCT_TYPE_META[product.type];

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="border-b bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={logo}
              alt="SelloraAI logo"
              className="h-6 w-6 rounded-sm object-contain shrink-0"
            />
            <span className="text-base sm:text-lg font-semibold tracking-tight truncate">
              SelloraAI
            </span>
          </div>
          <Button
            onClick={() => navigate("/")}
            size="sm"
            className="bg-indigo-600 hover:bg-indigo-700 shrink-0"
          >
            <span className="hidden sm:inline">Add Your Own Product</span>
            <span className="sm:hidden">List Product</span>
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 
        rid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6"
      >

        {/* left colums */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">

          <div className="relative overflow-hidden rounded-2xl border bg-white shadow-sm">
            <div className="relative h-44 sm:h-64 md:h-80 w-full">
              <CategoryThumbnail type={product.type} fill showIconBadge className="rounded-none" />
            </div>

            <div className="p-6 sm:p-8 md:p-12 text-center">
              <Badge className={`${typeMeta?.className} hover:${typeMeta?.className} text-md`}>
                <Sparkles className="h-3 w-3" />
                {typeMeta?.label ?? product.type}
              </Badge>

              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">
                {product.title}
              </h1>
              <p className="text-slate-500 mt-2 text-sm sm:text-base max-w-xl mx-auto">
                {product.description}
              </p>

              <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-5 sm:mt-7">
                ₹{product.price}
              </p>

              <Button
                onClick={() => setIsBuyOpen(true)}
                size="lg"
                className="mt-6 bg-indigo-600 hover:bg-indigo-700 gap-2 w-full sm:w-auto px-10 
                shadow-md shadow-indigo-200"
              >
                <ShoppingCart className="h-4 w-4" />
                Buy Now
              </Button>

            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 sm:p-8">
            <h2 className="text-base sm:text-lg font-semibold text-slate-900 border-b pb-3 mb-4">
              About this {typeMeta?.label ?? "Product"}
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {product.description}
            </p>
          </div>


        </div>

      </div>

    </div>
  )
}

export default PublicProduct
