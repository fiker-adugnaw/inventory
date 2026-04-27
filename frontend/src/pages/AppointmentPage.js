import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import MyAppointments from '../components/client/MyAppointments';
import ManageAppointments from '../components/lawyer/ManageAppointments';
import { useAuth } from '../hooks/useAuth';

const AppointmentPage = () => {
    const { user } = useAuth();
    const isLawyer = user?.userType === 'LAWYER';

    return (
        <MainLayout>
            {isLawyer ? (
                <ManageAppointments />
            ) : (
                <MyAppointments />
            )}
        </MainLayout>
    );
};

export default AppointmentPage;
