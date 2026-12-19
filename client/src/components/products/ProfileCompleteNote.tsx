import { UserRound } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card"


function ProfileCompleteNote() {
    return (
        <div className="min-h-[calc(100vh - 64px)] flex items-center justify-center px-4">
            <Card className="w-full max-w-md shadow-sm">
                <CardHeader className="text-center">
                    <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-50">
                        <UserRound className="w-7 h-7 text-indigo-600" />
                    </div>

                    <CardTitle className="text-xl">
                        Complete your Profile First
                    </CardTitle>

                    <CardDescription className="mt-2">
                        Before creating a product, please complete your partner profile and payment details
                    </CardDescription>

                </CardHeader>
            </Card>

        </div>
    )
}

export default ProfileCompleteNote
