import { useEffect } from 'react';
import api from '../utils/api';
import type { AppDispatch } from '@/redux/store/store';
import { useDispatch } from 'react-redux';
import { setAllOrdersData, setAllPublicPartners, setAllPublicProducts } from '@/redux/slice/publicSlice';


function useGetAllPublicData() {
    const dispatch = useDispatch<AppDispatch>()

    const getAllPublicPartners = async () => {
        try {
            const response = await api.get("/auth/partner/all");

            if (response?.data?.success) {
                const partners = response?.data?.data;
                dispatch(setAllPublicPartners(partners ?? []))
            }

            console.log(response?.data);
        } catch (error) {
            console.log(error);
            dispatch(setAllPublicPartners([]))
        }
    }

    const getAllPublicProducts = async () => {
        try {
            const response = await api.get("/public-products/all-public");

            if (response?.data?.success) {
                const products = response?.data?.data;
                dispatch(setAllPublicProducts(products ?? []))
            }

            console.log(response?.data);
        } catch (error) {
            console.log(error);
            dispatch(setAllPublicProducts([]))
        }
    }

    const getAllOrdersData = async () => {
        try{
            const response = await api.get("/order/all");

            if(response?.data?.success){
                const orders = response?.data?.data;
                dispatch(setAllOrdersData(orders ?? []))
            }

            console.log("response from the orders endpoint:", response?.data);
        }catch(error){
            console.log("Error fetching orders data:", error);
            dispatch(setAllOrdersData([]))
        }
    }

    useEffect(() => {
        getAllPublicPartners();
        getAllPublicProducts();
        getAllOrdersData();
    }, [])


    return null;
}

export default useGetAllPublicData
