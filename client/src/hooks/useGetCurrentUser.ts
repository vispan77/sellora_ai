import React, { useEffect } from 'react';
import api from '../utils/api';

function useGetCurrentUser() {

    const getCurrentUser = async () => {
        try {
            const response = await api.get("/me");

            if (!response?.data?.success) {
                return;
            }

            console.log(response?.data?.data)


        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getCurrentUser();
    }, []);
    
    return null;
}

export default useGetCurrentUser