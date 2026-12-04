import { useEffect } from 'react';
import api from '../utils/api';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@/redux/store/store';
import { setLoading, setUserData } from '@/redux/slice/userSlice';

function useGetCurrentUser() {

    const dispatch = useDispatch<AppDispatch>()

    const getCurrentUser = async () => {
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

    useEffect(() => {
        getCurrentUser();
    }, []);

    return null;
}

export default useGetCurrentUser