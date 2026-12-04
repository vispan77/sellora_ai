import { useEffect } from 'react';
import api from '../utils/api';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@/redux/store/store';
import { setAdmin, setLoading, setPartnerData, setUserData } from '@/redux/slice/userSlice';

function useGetCurrentUser() {

    const dispatch = useDispatch<AppDispatch>()

    const fetchCurrentUser = async () => {
        try {
            const response = await api.get("/me");

            if (!response?.data?.success) {
                return;
            }

            const user = response?.data?.data;

            console.log(user);

            //set the user in the redux
            dispatch(setUserData(user));

            dispatch(setLoading(false));


        } catch (error) {
            dispatch(setLoading(false));
            dispatch(setUserData(null));
        }
    }

    const fetchAdmin = async () => {
        try {
            const response = await api.get("/auth/admin");

            const admin = response?.data?.data;

            if (response?.data?.success) {
                dispatch(setAdmin(admin))
            }

            console.log(admin);

        } catch (error) {
            console.log(error);
            dispatch(setAdmin(null))
        }
    }

    const fetchPartner = async () => {
        try {
            const response = await api.get("/auth/partner/get");

            const partner = response?.data?.data;

            if (response?.data?.success) {
                dispatch(setPartnerData(partner))
            }

            console.log(partner);

        } catch (error) {
            console.log(error);
            dispatch(setPartnerData(null))
        }
    }

    useEffect(() => {
        fetchCurrentUser();
        fetchAdmin();
        fetchPartner()
    }, []);

    return null;
}

export default useGetCurrentUser