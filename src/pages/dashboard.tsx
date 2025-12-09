import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { LayoutDashboard, FileText, Users, Wallet, LogOut, Plus, ArrowUpRight, ArrowDownLeft, ChevronDown, ChevronRight } from 'lucide-react'
import { SUKUK_SERIES, RECENT_TRANSACTIONS } from '@/lib/mock-data'
import { useNavigate } from 'react-router-dom'
import { ModeToggle } from '@/components/mode-toggle'
import { SukukIssuanceModal } from '@/components/sukuk-issuance-modal'
import { InvestorManagement } from '@/components/investor-management'
import { SukukDetailsSheet } from '@/components/sukuk-details-sheet'

export function Dashboard() {
    const [activeTab, setActiveTab] = useState('overview')
    const [expandedMenus, setExpandedMenus] = useState({ sukuk: true, investors: true })
    const [isIssuanceModalOpen, setIsIssuanceModalOpen] = useState(false)
    const [selectedSukuk, setSelectedSukuk] = useState<any>(null)
    const [sukukList, setSukukList] = useState(SUKUK_SERIES)
    const navigate = useNavigate()

    const handleLogout = () => {
        navigate("/")
    }

    const handleIssueSukuk = (data: any) => {
        const newSukuk = {
            id: `sukuk_${sukukList.length + 1}`,
            name: data.name,
            symbol: data.symbol,
            amount: data.amount,
            price: data.price,
            yield: data.yield,
            maturity: data.maturity,
            status: "Pending",
            investors: 0,
            description: "Newly issued Sukuk series.",
            priceHistory: []
        }
        setSukukList([newSukuk, ...sukukList])
    }

    const handleUpdatePrice = (id: string, newPrice: string) => {
        setSukukList(prevList => prevList.map(sukuk => {
            if (sukuk.id === id) {
                const updatedHistory = [
                    { date: new Date().toISOString().split('T')[0], price: newPrice },
                    ...(sukuk.priceHistory || [])
                ]
                return { ...sukuk, price: newPrice, priceHistory: updatedHistory }
            }
            return sukuk
        }))
        // Also update selectedSukuk if it's the one being edited
        if (selectedSukuk && selectedSukuk.id === id) {
            setSelectedSukuk((prev: any) => ({
                ...prev,
                price: newPrice,
                priceHistory: [
                    { date: new Date().toISOString().split('T')[0], price: newPrice },
                    ...(prev.priceHistory || [])
                ]
            }))
        }
    }

    return (
        <div className="min-h-screen bg-background text-foreground flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-border bg-card p-6 flex flex-col">
                <div className="mb-8 flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center shadow-md">
                        <span className="text-white font-bold text-xl">A</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight leading-tight">Agrobank</h1>
                        <p className="text-xs text-muted-foreground">Tokenization Portal</p>
                    </div>
                </div>

                <nav className="space-y-2 flex-1">
                    <Button
                        variant={activeTab === 'overview' ? 'secondary' : 'ghost'}
                        className="w-full justify-start gap-2"
                        onClick={() => setActiveTab('overview')}
                    >
                        <LayoutDashboard className="h-4 w-4" />
                        Overview
                    </Button>

                    {/* Sukuk Management Submenu */}
                    <div className="space-y-1">
                        <Button
                            variant="ghost"
                            className="w-full justify-between hover:bg-transparent hover:underline"
                            onClick={() => setExpandedMenus(prev => ({ ...prev, sukuk: !prev.sukuk }))}
                        >
                            <span className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                Sukuk Management
                            </span>
                            {expandedMenus.sukuk ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </Button>
                        {expandedMenus.sukuk && (
                            <div className="ml-4 space-y-1 border-l border-border pl-2">
                                <Button
                                    variant={activeTab === 'sukuk-portfolio' ? 'secondary' : 'ghost'}
                                    className="w-full justify-start gap-2 h-8 text-sm"
                                    onClick={() => setActiveTab('sukuk-portfolio')}
                                >
                                    Portfolio
                                </Button>
                                <Button
                                    variant={activeTab === 'sukuk-history' ? 'secondary' : 'ghost'}
                                    className="w-full justify-start gap-2 h-8 text-sm"
                                    onClick={() => setActiveTab('sukuk-history')}
                                >
                                    Issuance History
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Investor Relations Submenu */}
                    <div className="space-y-1">
                        <Button
                            variant="ghost"
                            className="w-full justify-between hover:bg-transparent hover:underline"
                            onClick={() => setExpandedMenus(prev => ({ ...prev, investors: !prev.investors }))}
                        >
                            <span className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                Investor Relations
                            </span>
                            {expandedMenus.investors ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </Button>
                        {expandedMenus.investors && (
                            <div className="ml-4 space-y-1 border-l border-border pl-2">
                                <Button
                                    variant={activeTab === 'investor-whitelist' ? 'secondary' : 'ghost'}
                                    className="w-full justify-start gap-2 h-8 text-sm"
                                    onClick={() => setActiveTab('investor-whitelist')}
                                >
                                    Whitelist
                                </Button>
                                <Button
                                    variant={activeTab === 'investor-distribution' ? 'secondary' : 'ghost'}
                                    className="w-full justify-start gap-2 h-8 text-sm"
                                    onClick={() => setActiveTab('investor-distribution')}
                                >
                                    Bond Distribution
                                </Button>
                            </div>
                        )}
                    </div>
                </nav>

                <div className="mt-auto pt-6 border-t border-border">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="/avatars/01.png" />
                            <AvatarFallback>AD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium truncate">Admin User</p>
                            <p className="text-xs text-muted-foreground truncate">admin@agrobank.com.my</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        onClick={handleLogout}
                    >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">
                            {activeTab === 'overview' ? 'Dashboard Overview' :
                                activeTab.startsWith('sukuk') ? 'Sukuk Management' :
                                    'Investor Relations'}
                        </h2>
                        <p className="text-muted-foreground">
                            {activeTab === 'overview' ? 'Welcome back, here is your portfolio summary.' :
                                activeTab === 'sukuk-portfolio' ? 'Manage your issued Sukuk series and create new ones.' :
                                    activeTab === 'sukuk-history' ? 'View historical issuance records.' :
                                        activeTab === 'investor-whitelist' ? 'Manage investor whitelist approvals.' :
                                            'Manage bond distribution to investors.'}
                        </p>
                    </div>
                    <div className="flex gap-4 items-center">
                        <ModeToggle />
                        {activeTab.startsWith('sukuk') && (
                            <Button onClick={() => setIsIssuanceModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white">
                                <Plus className="mr-2 h-4 w-4" /> Issue New Sukuk
                            </Button>
                        )}
                    </div>
                </header>

                {activeTab === 'overview' && (
                    <div className="space-y-8">
                        {/* KPI Cards */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Assets Tokenized</CardTitle>
                                    <Wallet className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">RM 400M</div>
                                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Active Sukuk Series</CardTitle>
                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">3</div>
                                    <p className="text-xs text-muted-foreground">2 Pending Approval</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Investors</CardTitle>
                                    <Users className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">481</div>
                                    <p className="text-xs text-muted-foreground">+12 since last week</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Avg. Yield</CardTitle>
                                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">4.75%</div>
                                    <p className="text-xs text-muted-foreground">+0.2% vs market avg</p>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                            <Card className="col-span-4">
                                <CardHeader>
                                    <CardTitle>Active Sukuk Performance</CardTitle>
                                </CardHeader>
                                <CardContent className="pl-2">
                                    <div className="h-[300px] flex items-center justify-center bg-muted/10 rounded-md border-dashed border text-muted-foreground">
                                        Performance Chart Placeholder (Yield vs Time)
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="col-span-3">
                                <CardHeader>
                                    <CardTitle>Recent Transactions</CardTitle>
                                    <CardDescription>
                                        Latest subscription and redemption activities.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-8">
                                        {RECENT_TRANSACTIONS.map((tx) => (
                                            <div key={tx.id} className="flex items-center">
                                                <div className={`h-9 w-9 rounded-full flex items-center justify-center border ${tx.type === 'Subscription' ? 'bg-green-100 border-green-200 text-green-600' : 'bg-blue-100 border-blue-200 text-blue-600'}`}>
                                                    {tx.type === 'Subscription' ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                                                </div>
                                                <div className="ml-4 space-y-1">
                                                    <p className="text-sm font-medium leading-none">{tx.investor}</p>
                                                    <p className="text-xs text-muted-foreground">{tx.type}</p>
                                                </div>
                                                <div className="ml-auto font-medium">
                                                    {tx.type === 'Subscription' ? '+' : '-'}{tx.amount}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}

                {(activeTab === 'sukuk-portfolio' || activeTab === 'sukuk-history') && (
                    <>
                        <Card>
                            <CardHeader>
                                <CardTitle>{activeTab === 'sukuk-portfolio' ? 'Active Portfolio' : 'Issuance History'}</CardTitle>
                                <CardDescription>
                                    {activeTab === 'sukuk-portfolio' ? 'Detailed view of all active Sukuk series.' : 'Historical record of all past issuances.'}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Series Name</TableHead>
                                            <TableHead>Symbol</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Price</TableHead>
                                            <TableHead>Yield</TableHead>
                                            <TableHead>Maturity</TableHead>
                                            <TableHead>Investors</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sukukList.map((sukuk) => (
                                            <TableRow key={sukuk.id}>
                                                <TableCell className="font-medium">
                                                    <div>{sukuk.name}</div>
                                                    <div className="text-xs text-muted-foreground truncate max-w-[200px]">{sukuk.description}</div>
                                                </TableCell>
                                                <TableCell>{sukuk.symbol}</TableCell>
                                                <TableCell>{sukuk.amount}</TableCell>
                                                <TableCell>{sukuk.price}</TableCell>
                                                <TableCell>{sukuk.yield}</TableCell>
                                                <TableCell>{sukuk.maturity}</TableCell>
                                                <TableCell>{sukuk.investors}</TableCell>
                                                <TableCell>
                                                    <Badge variant={sukuk.status === 'Active' ? 'default' : 'secondary'} className={sukuk.status === 'Active' ? 'bg-green-600 hover:bg-green-700' : ''}>
                                                        {sukuk.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="sm" onClick={() => setSelectedSukuk(sukuk)}>Details</Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <SukukIssuanceModal
                            open={isIssuanceModalOpen}
                            onOpenChange={setIsIssuanceModalOpen}
                            onSubmit={handleIssueSukuk}
                        />
                        <SukukDetailsSheet
                            open={!!selectedSukuk}
                            onOpenChange={(open) => !open && setSelectedSukuk(null)}
                            sukuk={selectedSukuk}
                            onUpdatePrice={handleUpdatePrice}
                        />
                    </>
                )}
                {(activeTab === 'investor-whitelist' || activeTab === 'investor-distribution') && <InvestorManagement defaultTab={activeTab === 'investor-whitelist' ? 'whitelist' : 'distribution'} />}
            </main>
        </div>
    )
}
