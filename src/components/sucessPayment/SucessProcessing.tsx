import {Loader2} from "lucide-react"

export default function SuccessProcessing() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
                <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto mb-4"/>
                <p className="text-lg text-muted-foreground">
                    Processing your order...
                </p>
            </div>
        </div>
    )
}
