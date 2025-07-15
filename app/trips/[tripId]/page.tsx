import { auth } from "@/auth";
import TripDetails, { type TripWithLocation } from "@/components/TripDetails";
import { prisma } from "@/lib/prisma";

export default async function TripDetailsPage({
    params,
}: {
    params: Promise<{ tripId: string }>;
}) {
    const { tripId } = await params;

    const session = await auth();

    if (!session) {
        return <div>Please sign in</div>;
    }

    const trip = await prisma.trip.findFirst({
        where: {
            id: tripId,
            userId: session.user?.id,
        },
        include: { locations: true },
    });

    if (!trip) {
        return <div>Trip not found.</div>;
    }

    return <TripDetails trip={trip as TripWithLocation} />;
}
