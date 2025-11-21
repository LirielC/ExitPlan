import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    try {
        const data = await req.json()

        const subscription = await prisma.subscription.create({
            data: {
                ...data,
                userId: session.user.id,
            },
        })

        return NextResponse.json(subscription)
    } catch (error) {
        return NextResponse.json({ error: "Erro ao criar assinatura" }, { status: 500 })
    }
}

export async function GET(req: Request) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const subscriptions = await prisma.subscription.findMany({
        where: { userId: session.user.id },
        orderBy: { startDate: 'asc' }
    })

    return NextResponse.json(subscriptions)
}
