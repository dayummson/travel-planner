"use server";

import { auth } from "@/auth";
import { prisma } from "../prisma";
import { redirect } from "next/navigation";

async function geocodeAddress(address: string) {
    const encodedAddress = encodeURIComponent(address);
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodedAddress}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.length === 0) {
        throw new Error("Address not found");
    }

    const { lat, lon } = data[0];
    return { lat: parseFloat(lat), lng: parseFloat(lon) };
}

export async function addLocation(formData: FormData, tripId: string) {
    const session = await auth();

    if (!session) throw new Error("Not Authenticated!");

    const address = formData.get("address")?.toString();

    if (!address) throw new Error("Address is required!");

    const { lat, lng } = await geocodeAddress(address);

    const count = await prisma.location.count({
        where: { tripId: tripId },
    });

    await prisma.location.create({
        data: {
            locationTitle: address,
            lat: lat,
            lng: lng,
            tripId,
            order: count,
        },
    });

    redirect(`/trips/${tripId}`);
}
