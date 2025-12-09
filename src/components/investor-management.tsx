import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Check, X, Send } from "lucide-react"

const MOCK_INVESTORS = [
    { id: "inv_1", name: "Tabung Haji", type: "Institutional", kycStatus: "Approved", whitelistStatus: "Approved" },
    { id: "inv_2", name: "PNB", type: "Institutional", kycStatus: "Approved", whitelistStatus: "Approved" },
    { id: "inv_3", name: "KWSP", type: "Institutional", kycStatus: "Approved", whitelistStatus: "Pending" },
    { id: "inv_4", name: "High Net Worth Individual A", type: "Individual", kycStatus: "Pending", whitelistStatus: "Pending" },
]

interface InvestorManagementProps {
    defaultTab?: 'whitelist' | 'distribution'
}

export function InvestorManagement({ defaultTab = 'whitelist' }: InvestorManagementProps) {
    const [investors, setInvestors] = useState(MOCK_INVESTORS)

    const handleApprove = (id: string) => {
        setInvestors(investors.map(inv =>
            inv.id === id ? { ...inv, whitelistStatus: "Approved" } : inv
        ))
    }

    const handleReject = (id: string) => {
        setInvestors(investors.map(inv =>
            inv.id === id ? { ...inv, whitelistStatus: "Rejected" } : inv
        ))
    }

    const handleDistribute = (id: string) => {
        alert(`Bond allocation initiated for ${id}`)
    }

    return (
        <Tabs defaultValue="whitelist" className="space-y-4">
            <TabsList>
                <TabsTrigger value="whitelist">Whitelist Management</TabsTrigger>
                <TabsTrigger value="distribution">Bond Distribution</TabsTrigger>
            </TabsList>

            <TabsContent value="whitelist">
                <Card>
                    <CardHeader>
                        <CardTitle>Investor Whitelist</CardTitle>
                        <CardDescription>
                            Review and approve investors for Sukuk subscription.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Investor Name</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>KYC Status</TableHead>
                                    <TableHead>Whitelist Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {investors.map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell className="font-medium">{inv.name}</TableCell>
                                        <TableCell>{inv.type}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{inv.kycStatus}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    inv.whitelistStatus === 'Approved' ? 'default' :
                                                        inv.whitelistStatus === 'Rejected' ? 'destructive' : 'secondary'
                                                }
                                                className={inv.whitelistStatus === 'Approved' ? 'bg-green-600' : ''}
                                            >
                                                {inv.whitelistStatus}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {inv.whitelistStatus === 'Pending' && (
                                                <div className="flex justify-end gap-2">
                                                    <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-green-600" onClick={() => handleApprove(inv.id)}>
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-red-600" onClick={() => handleReject(inv.id)}>
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="distribution">
                <Card>
                    <CardHeader>
                        <CardTitle>Bond Distribution</CardTitle>
                        <CardDescription>
                            Allocate Sukuk bonds to approved investors.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Investor Name</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {investors.filter(i => i.whitelistStatus === 'Approved').map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell className="font-medium">{inv.name}</TableCell>
                                        <TableCell>{inv.type}</TableCell>
                                        <TableCell>
                                            <Badge className="bg-green-600">Whitelisted</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button size="sm" onClick={() => handleDistribute(inv.name)}>
                                                <Send className="mr-2 h-4 w-4" /> Allocate Bond
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    )
}
