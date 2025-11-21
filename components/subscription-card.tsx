"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ExternalLink, Trash2, Edit2 } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Subscription {
    id: string
    name: string
    price: number
    startDate: Date
    cycle: string
    cancelUrl: string | null
}

export function SubscriptionCard({ sub }: { sub: Subscription }) {
    const router = useRouter()
    const [deleting, setDeleting] = useState(false)

    async function handleDelete() {
        if (!confirm("Tem certeza que deseja excluir esta assinatura?")) return

        setDeleting(true)
        try {
            const res = await fetch(`/api/subscriptions/${sub.id}`, {
                method: "DELETE",
            })

            if (res.ok) {
                router.refresh()
            } else {
                alert("Erro ao excluir")
            }
        } catch (error) {
            console.error(error)
            alert("Erro ao excluir")
        } finally {
            setDeleting(false)
        }
    }

    return (
        <Card className="group hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg font-semibold">{sub.name}</CardTitle>
                        <CardDescription className="capitalize">{sub.cycle.toLowerCase()}</CardDescription>
                    </div>
                    <div className="bg-primary/10 text-primary font-bold px-2.5 py-0.5 rounded-full text-sm">
                        R$ {sub.price.toFixed(2)}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pb-3">
                <div className="flex items-center text-sm text-muted-foreground gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Renova em {format(new Date(sub.startDate), "dd 'de' MMMM", { locale: ptBR })}</span>
                </div>
            </CardContent>
            <CardFooter className="pt-3 border-t bg-gray-50/50 dark:bg-gray-900/50 flex justify-between gap-2">
                {sub.cancelUrl ? (
                    <a
                        href={sub.cancelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                        Cancelar <ExternalLink className="h-3 w-3" />
                    </a>
                ) : (
                    <span className="text-sm text-muted-foreground">Sem link</span>
                )}

                <div className="flex gap-1">
                    <Link href={`/dashboard/${sub.id}/edit`}>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-primary"
                        >
                            <Edit2 className="h-4 w-4" />
                        </Button>
                    </Link>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={handleDelete}
                        disabled={deleting}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </CardFooter>
        </Card>
    )
}
