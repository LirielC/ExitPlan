import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function DELETE(
    req: Request,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    try {
        const subscription = await prisma.subscription.findUnique({
            where: { id: params.id },
        })

        if (!subscription || subscription.userId !== session.user.id) {
            return NextResponse.json({ error: "Assinatura não encontrada" }, { status: 404 })
        }

        await prisma.subscription.delete({
            where: { id: params.id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error("Delete error:", error)
        return NextResponse.json({ error: "Erro ao excluir assinatura: " + (error as Error).message }, { status: 500 })
    }
}

export async function PATCH(
    req: Request,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    try {
        const json = await req.json()
        const { name, price, cycle, startDate, cancelUrl, reminderDays } = json

        const subscription = await prisma.subscription.findUnique({
            where: { id: params.id },
        })

        if (!subscription || subscription.userId !== session.user.id) {
            return NextResponse.json({ error: "Assinatura não encontrada" }, { status: 404 })
        }

        const updated = await prisma.subscription.update({
            where: { id: params.id },
            data: {
                name,
                price: parseFloat(price),
                cycle,
                startDate: new Date(startDate),
                cancelUrl,
                reminderDays: parseInt(reminderDays),
            },
        })

        return NextResponse.json(updated)
    } catch (error) {
        console.error("Update error:", error)
        return NextResponse.json({ error: "Erro ao atualizar assinatura" }, { status: 500 })
    }
}
