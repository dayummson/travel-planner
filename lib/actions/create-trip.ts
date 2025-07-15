"use server";

import { auth } from "@/auth";
import { prisma } from "../prisma";
import { redirect } from "next/navigation";

export async function createTrip(formData: FormData) {
    const session = await auth();

    if (!session || !session.user?.id) {
        throw new Error("Not Authenticated!");
    }

    const title = formData.get("title")?.toString();
    const description = formData.get("description")?.toString();
    const startDateStr = formData.get("start-date")?.toString();
    const endDateStr = formData.get("end-date")?.toString();
    const imageUrl = formData.get("image-url")?.toString();

    if (!title || !description || !startDateStr || !endDateStr) {
        throw new Error("All fields are required!");
    }

    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);

    await prisma.trip.create({
        data: {
            title: title,
            description: description,
            startDate: startDate,
            endDate: endDate,
            userId: session.user.id,
            imageUrl: imageUrl,
        },
    });

    redirect("/trips");
}
