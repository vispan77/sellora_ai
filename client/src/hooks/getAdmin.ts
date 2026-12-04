import { setAdmin } from '@/redux/slice/userSlice';
import type { AppDispatch } from '@/redux/store/store';
import api from '@/utils/api';
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';

function getAdmin() {

    const dispatch = useDispatch<AppDispatch>()

    const getAdmin = async() => {
        try {
            const response = await api.get("/auth/admin");

            const admin = response?.data?.data;

            if(response?.data?.success){
                dispatch(setAdmin(admin))
            }

            console.log(admin);

        } catch (error) {
            console.log(error);
            dispatch(setAdmin(null))
        }
    }

    useEffect(() => {
        getAdmin();
    }, [])
  return null
}

export default getAdmin
