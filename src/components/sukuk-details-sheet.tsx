import { useState } from "react"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Pencil, Check, X } from "lucide-react"

interface SukukDetailsSheetProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    sukuk: any
    onUpdatePrice: (id: string, newPrice: string) => void
}

export function SukukDetailsSheet({ open, onOpenChange, sukuk, onUpdatePrice }: SukukDetailsSheetProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [newPrice, setNewPrice] = useState("")

    if (!sukuk) return null

    const handleSave = () => {
        if (newPrice) {
            onUpdatePrice(sukuk.id, newPrice)
            setIsEditing(false)
            setNewPrice("")
        }
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>{sukuk.name}</SheetTitle>
                    <SheetDescription>
                        {sukuk.symbol} • {sukuk.maturity} Maturity
                    </SheetDescription>
                </SheetHeader>

                <div className="py-6 space-y-6">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Current Price</p>
                            {isEditing ? (
                                <div className="flex items-center gap-2">
                                    <Input
                                        value={newPrice}
                                        onChange={(e) => setNewPrice(e.target.value)}
                                        placeholder={sukuk.price}
                                        className="h-8 w-24"
                                    />
                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600" onClick={handleSave}>
                                        <Check className="h-4 w-4" />
                                    </Button>
                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600" onClick={() => setIsEditing(false)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <p className="text-2xl font-bold">{sukuk.price}</p>
                                    <Button size="icon" variant="ghost" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={() => { setIsEditing(true); setNewPrice(sukuk.price) }}>
                                        <Pencil className="h-3 w-3" />
                                    </Button>
                                </div>
                            )}
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Yield</p>
                            <p className="text-2xl font-bold text-green-600">{sukuk.yield}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Total Amount</p>
                            <p className="text-lg font-semibold">{sukuk.amount}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Status</p>
                            <Badge variant={sukuk.status === 'Active' ? 'default' : 'secondary'} className={sukuk.status === 'Active' ? 'bg-green-600' : ''}>
                                {sukuk.status}
                            </Badge>
                        </div>
                    </div>

                    <Separator />

                    {/* Price History */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Price History</h3>
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Price</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sukuk.priceHistory && sukuk.priceHistory.length > 0 ? (
                                        sukuk.priceHistory.map((history: any, index: number) => (
                                            <TableRow key={index}>
                                                <TableCell>{history.date}</TableCell>
                                                <TableCell className="text-right font-medium">{history.price}</TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={2} className="text-center text-muted-foreground">
                                                No price history available.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </div>

                    <Separator />

                    {/* Description */}
                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold">Description</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            {sukuk.description}
                        </p>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}
