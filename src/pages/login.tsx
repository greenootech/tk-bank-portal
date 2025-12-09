import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ModeToggle } from "@/components/mode-toggle"

export function LoginPage() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        // Simulate API call
        setTimeout(() => {
            setLoading(false)
            navigate("/dashboard")
        }, 1000)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
            <div className="absolute top-4 right-4 z-50">
                <ModeToggle />
            </div>

            {/* Background decoration - Agrobank Red/Black theme */}
            <div className="absolute inset-0 z-0 bg-white dark:bg-zinc-950 transition-colors duration-500">
                <div className="absolute top-0 -left-4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
                <div className="absolute bottom-0 -right-4 w-96 h-96 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            </div>

            <Card className="w-[400px] z-10 shadow-2xl border-border/50 bg-card/95 backdrop-blur">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-6">
                        {/* Placeholder for Agrobank Logo */}
                        <div className="h-16 w-16 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
                            <span className="text-white font-bold text-2xl">A</span>
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-foreground">Agrobank Portal</CardTitle>
                    <CardDescription>
                        Secure access for authorized bank personnel only.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin}>
                        <div className="grid w-full items-center gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="email">Bank ID / Email</Label>
                                <Input id="email" defaultValue="admin@agrobank.com.my" type="email" required className="bg-background/50" />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" defaultValue="password123" type="password" required className="bg-background/50" />
                            </div>
                        </div>
                        <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-white font-semibold" type="submit" disabled={loading}>
                            {loading ? "Authenticating..." : "Login to Portal"}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center">
                    <p className="text-xs text-muted-foreground">
                        © 2024 Agrobank Malaysia. All rights reserved.
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
