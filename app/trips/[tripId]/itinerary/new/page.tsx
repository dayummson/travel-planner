import NewLocation from "@/components/NewLocation";

export default async function CreateItineraryPage({
    params,
}: {
    params: Promise<{ tripId: string }>;
}) {
    const { tripId } = await params;

    return <NewLocation tripId={tripId} />;
}
