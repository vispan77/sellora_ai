import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import useGetAllPublicData from '@/hooks/useGetAllPublicData'
import type { RootState } from '@/redux/store/store';
import { AlertTriangle } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

function PublicPartner() {
    useGetAllPublicData();

    const navigate = useNavigate();

    const slug = useParams<{ slug: string }>();

    const { allPublicPartners, allPublicProducts } = useSelector((state: RootState) => state.public);

    console.log("allPublicPartners", allPublicPartners);
    console.log("allPublicProducts", allPublicProducts);

    const partner = allPublicPartners.find((partner) => partner.partnerProfile?.slug === slug.slug &&
        partner.isActive === true);

    const products = partner ? allPublicProducts.filter((product) => product.partnerId === partner._id) : [];

    if (!partner) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
                <Card className="w-full max-w-md shadow-sm">
                    <CardHeader className="text-center">
                        <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-50">
                            <AlertTriangle className="w-7 h-7 text-amber-600" />
                        </div>

                        <CardTitle className="text-xl">
                            Creator Unavailable
                        </CardTitle>

                        <CardDescription className="mt-2">
                            This creator profile is currently unavailable or no longer exists.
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

    return (
        <div className="min-h-screen bg-slate-50">

        </div>
    )
}

export default PublicPartner
