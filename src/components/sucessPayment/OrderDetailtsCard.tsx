import {Receipt} from "lucide-react"

interface OrderDetailsCardProps {
    orderId: string | null
    sessionId: string | null
}

export default function OrderDetailsCard({
                                             orderId,
                                             sessionId,
                                         }: OrderDetailsCardProps) {
    return (
        <div
            className="glass-effect border-2 border-green-500/30 rounded-2xl p-8 animate-in slide-in-from-bottom duration-700 delay-200">
            <div className="flex items-center gap-3 mb-6">
                <Receipt className="w-6 h-6 text-green-500"/>
                <h2 className="text-2xl font-bold text-foreground">
                    Order Details
                </h2>
            </div>

            <div className="space-y-4">
                <DetailRow label="Order ID" value={orderId}/>
                <DetailRow
                    label="Session ID"
                    value={sessionId?.substring(0, 30)}
                />
                <StatusRow/>
            </div>

            <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                <p className="text-sm text-muted-foreground text-center">
                    A confirmation email has been sent to your registered email address.
                </p>
            </div>
        </div>
    )
}

function DetailRow({label, value}: { label: string; value?: string | null }) {
    return (
        <div className="flex justify-between items-center p-4 bg-background/50 rounded-xl border border-border">
            <span className="text-muted-foreground font-medium">{label}</span>
            <span className="text-foreground font-mono text-sm bg-primary/10 px-3 py-1 rounded-lg">
                {value ?? "—"}
            </span>
        </div>
    )
}

function StatusRow() {
    return (
        <div className="flex justify-between items-center p-4 bg-green-500/10 rounded-xl border border-green-500/20">
            <span className="text-green-600 dark:text-green-400 font-medium">
                Status
            </span>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
                <span className="text-green-600 dark:text-green-400 font-bold">
                    Completed
                </span>
            </div>
        </div>
    )
}
