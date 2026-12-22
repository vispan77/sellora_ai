import { useEffect } from 'react';
import api from '../utils/api';


function useGetAllPublicData() {

    const getAllPublicPartners = async () => {
        try {
            const response = await api.get("/auth/partner/all");

            console.log(response?.data);
        } catch (error) {
            console.log(error);
        }
    }

    const getAllPublicProducts = async () => {
        try {
            const response = await api.get("/public-products/all-public");

            console.log(response?.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getAllPublicPartners();
        getAllPublicProducts();
    }, [])


    return null;
}

export default useGetAllPublicData
