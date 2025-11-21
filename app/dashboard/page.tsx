import { auth, signOut } from "@/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, CreditCard, LogOut, TrendingUp } from "lucide-react"
import { SubscriptionCard } from "@/components/subscription-card"

export default async function DashboardPage() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/login")
    }

    const subscriptions = await prisma.subscription.findMany({
        where: { userId: session.user.id },
        orderBy: { startDate: 'asc' }
    })

    const totalMonthlyCost = subscriptions.reduce((acc, sub) => {
        return acc + sub.price
    }, 0)

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-950">
            {/* Navbar */}
            <header className="sticky top-0 z-30 w-full border-b bg-white/80 dark:bg-gray-950/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                            <LogOut className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">ExitPlan</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground hidden sm:inline-block">
                            {session.user?.name}
                        </span>
                        <form
                            action={async () => {
                                "use server"
                                await signOut()
                            }}
                        >
                            <Button variant="ghost" size="sm">Sair</Button>
                        </form>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                        <p className="text-muted-foreground">Gerencie suas assinaturas e gastos mensais.</p>
                    </div>
                    <Link href="/dashboard/new">
                        <Button className="w-full sm:w-auto gap-2">
                            <Plus className="h-4 w-4" /> Nova Assinatura
                        </Button>
                    </Link>
                </div>

                {/* Stats Section */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Gasto Mensal Total</CardTitle>
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">R$ {totalMonthlyCost.toFixed(2)}</div>
                            <p className="text-xs text-muted-foreground">
                                +0% em relação ao mês passado
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Assinaturas Ativas</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{subscriptions.length}</div>
                            <p className="text-xs text-muted-foreground">
                                Serviços monitorados
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Subscriptions Grid */}
                {subscriptions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-lg bg-gray-50 dark:bg-gray-900/50">
                        <div className="h-12 w-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                            <CreditCard className="h-6 w-6 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium">Nenhuma assinatura</h3>
                        <p className="text-muted-foreground max-w-sm mt-2 mb-6">
                            Adicione sua primeira assinatura para começar a monitorar seus gastos e datas de renovação.
                        </p>
                        <Link href="/dashboard/new">
                            <Button>Adicionar Assinatura</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {subscriptions.map((sub) => (
                            <SubscriptionCard key={sub.id} sub={sub} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
