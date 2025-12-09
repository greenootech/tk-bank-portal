import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface SukukIssuanceModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (data: any) => void
}

export function SukukIssuanceModal({ open, onOpenChange, onSubmit }: SukukIssuanceModalProps) {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        symbol: "",
        amount: "",
        price: "RM 1.00",
        yield: "",
        maturity: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        // Simulate network delay
        setTimeout(() => {
            onSubmit(formData)
            setLoading(false)
            onOpenChange(false)
            // Reset form
            setFormData({
                name: "",
                symbol: "",
                amount: "",
                price: "RM 1.00",
                yield: "",
                maturity: "",
            })
        }, 1000)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Issue New Sukuk</DialogTitle>
                    <DialogDescription>
                        Enter the details for the new Sukuk series. Click issue when you're done.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g. Green Energy Fund"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="symbol" className="text-right">
                                Symbol
                            </Label>
                            <Input
                                id="symbol"
                                value={formData.symbol}
                                onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g. AGRO-GEF"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="amount" className="text-right">
                                Amount
                            </Label>
                            <Input
                                id="amount"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g. RM 50,000,000"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="price" className="text-right">
                                Price
                            </Label>
                            <Input
                                id="price"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="yield" className="text-right">
                                Yield
                            </Label>
                            <Input
                                id="yield"
                                value={formData.yield}
                                onChange={(e) => setFormData({ ...formData, yield: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g. 4.5%"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="maturity" className="text-right">
                                Maturity
                            </Label>
                            <Input
                                id="maturity"
                                value={formData.maturity}
                                onChange={(e) => setFormData({ ...formData, maturity: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g. 5 Years"
                                required
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={loading}>
                            {loading ? "Issuing..." : "Issue Sukuk"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
