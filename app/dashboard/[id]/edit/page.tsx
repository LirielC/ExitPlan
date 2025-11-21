"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { CalendarIcon, ArrowLeft, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import React from "react"

export default function EditSubscriptionPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [date, setDate] = useState<Date>()
    const [subscriptionId, setSubscriptionId] = useState<string | null>(null)
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        cycle: "MONTHLY",
        cancelUrl: "",
        reminderDays: "7"
    })

    useEffect(() => {
        async function unwrapParams() {
            const resolvedParams = await params
            setSubscriptionId(resolvedParams.id)
        }
        unwrapParams()
    }, [params])

    useEffect(() => {
        if (!subscriptionId) return

        async function fetchSubscription() {
            try {
                const res = await fetch(`/api/subscriptions`)
                const data = await res.json()
                const sub = data.find((s: any) => s.id === subscriptionId)

                if (sub) {
                    setFormData({
                        name: sub.name,
                        price: sub.price.toString(),
                        cycle: sub.cycle,
                        cancelUrl: sub.cancelUrl || "",
                        reminderDays: sub.reminderDays.toString()
                    })
                    setDate(new Date(sub.startDate))
                } else {
                    router.push("/dashboard")
                }
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }
        fetchSubscription()
    }, [subscriptionId, router])

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!date || !subscriptionId) return

        setSaving(true)
        try {
            const res = await fetch(`/api/subscriptions/${subscriptionId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    startDate: date.toISOString(),
                }),
            })

            if (res.ok) {
                router.push("/dashboard")
                router.refresh()
            }
        } catch (error) {
            console.error(error)
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-950 p-4 sm:p-8">
            <div className="max-w-2xl mx-auto space-y-8">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Editar Assinatura</h1>
                        <p className="text-muted-foreground">Atualize os detalhes da sua assinatura.</p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Detalhes do Serviço</CardTitle>
                        <CardDescription>Preencha as informações atualizadas abaixo.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nome do Serviço</Label>
                                    <Input
                                        id="name"
                                        placeholder="Ex: Netflix, Spotify"
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="price">Preço (R$)</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        required
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>Ciclo de Pagamento</Label>
                                    <Select
                                        value={formData.cycle}
                                        onValueChange={v => setFormData({ ...formData, cycle: v })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="MONTHLY">Mensal</SelectItem>
                                            <SelectItem value="YEARLY">Anual</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2 flex flex-col">
                                    <Label>Próxima Cobrança</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-full pl-3 text-left font-normal",
                                                    !date && "text-muted-foreground"
                                                )}
                                            >
                                                {date ? (
                                                    format(date, "PPP", { locale: ptBR })
                                                ) : (
                                                    <span>Selecione uma data</span>
                                                )}
                                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={date}
                                                onSelect={setDate}
                                                disabled={(date) => date < new Date("1900-01-01")}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="cancelUrl">Link de Cancelamento (Opcional)</Label>
                                <Input
                                    id="cancelUrl"
                                    placeholder="https://..."
                                    value={formData.cancelUrl}
                                    onChange={e => setFormData({ ...formData, cancelUrl: e.target.value })}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Link direto para a página de cancelamento do serviço.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="reminder">Lembrar-me antes de (dias)</Label>
                                <Select
                                    value={formData.reminderDays}
                                    onValueChange={v => setFormData({ ...formData, reminderDays: v })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1">1 dia antes</SelectItem>
                                        <SelectItem value="3">3 dias antes</SelectItem>
                                        <SelectItem value="5">5 dias antes</SelectItem>
                                        <SelectItem value="7">7 dias antes</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex justify-end gap-4 pt-4">
                                <Button type="button" variant="outline" onClick={() => router.back()}>
                                    Cancelar
                                </Button>
                                <Button type="submit" disabled={saving}>
                                    {saving ? "Salvando..." : "Salvar Alterações"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
