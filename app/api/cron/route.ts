import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { addDays, startOfDay, endOfDay } from "date-fns"

export async function GET() {
    try {
        // Simular a data de hoje (ou pegar real)
        const today = new Date()

        // Buscar todas as assinaturas
        // Otimização: Em produção, filtraríamos no banco. Aqui faremos em memória para simplificar a lógica de "dias restantes"
        const subscriptions = await prisma.subscription.findMany({
            include: {
                user: {
                    include: {
                        notificationSettings: true
                    }
                }
            }
        })

        const notificationsSent = []

        for (const sub of subscriptions) {
            // Lógica simplificada de renovação mensal
            // Se a data de início for dia 19, todo dia 19 renova.
            // Vamos calcular a PRÓXIMA renovação baseada na data de hoje.

            const nextRenewal = new Date(today.getFullYear(), today.getMonth(), sub.startDate.getDate())
            if (nextRenewal < today) {
                nextRenewal.setMonth(nextRenewal.getMonth() + 1)
            }

            // Calcular dias até a renovação
            const diffTime = Math.abs(nextRenewal.getTime() - today.getTime())
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

            // Se faltar exatamente X dias (conforme configurado pelo usuário)
            if (diffDays === sub.reminderDays) {
                // DISPARAR NOTIFICAÇÃO
                const message = `Olá ${sub.user.name}, sua assinatura da ${sub.name} (R$ ${sub.price}) vence em ${diffDays} dias (${nextRenewal.toLocaleDateString()}). Cancele aqui se desejar: ${sub.cancelUrl || 'N/A'}`

                console.log(`[SIMULAÇÃO] Enviando notificação para ${sub.user.email}: ${message}`)

                notificationsSent.push({
                    user: sub.user.email,
                    subscription: sub.name,
                    message
                })
            }
        }

        return NextResponse.json({ success: true, notificationsSent })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Erro ao processar notificações" }, { status: 500 })
    }
}
