import { auth } from "@/auth";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import React from "react";

const TripsPage = async () => {
    const session = await auth();

    const trips = await prisma.trip.findMany({
        where: {
            userId: session?.user?.id,
        },
    });

    const sortedTrips = trips
        .slice()
        .sort(
            (a, b) =>
                new Date(b.startDate).getTime() -
                new Date(a.startDate).getTime()
        );

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const upcomingTrips = sortedTrips.filter(
        (trip) => new Date(trip.startDate) >= today
    );

    if (!session || !session.user)
        return (
            <div className="flex items-center justify-center h-screen text-gray-700 text-xl">
                Please sign in
            </div>
        );
    return (
        <div className="space-y-6 container mx-auto px-4 py-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>

                <Link href="/trips/new">
                    <Button className="active:scale-98">New trip</Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Welcome back, {session.user.name}</CardTitle>
                </CardHeader>

                <CardContent>
                    <p>
                        {trips.length === 0
                            ? "Start planning your first trip by clicking the button above"
                            : `You have ${trips.length} ${
                                  trips.length > 1 ? "trips" : "trip"
                              } planned. ${
                                  upcomingTrips.length > 0
                                      ? `${upcomingTrips.length} upcoming.`
                                      : ``
                              }`}
                    </p>
                </CardContent>
            </Card>

            <div className="">
                <h2 className="text-xl font-semibold mb-4">
                    Your recent trips
                </h2>
                {trips.length === 0 ? (
                    <Card className="flex flex-col items-center justify-center py-8">
                        <CardContent>
                            <h3 className="text-xl font-medium mb-2">
                                No trips yet
                            </h3>
                            <p className="text-center mb-4 max-w-md">
                                Start planning your adventure by creating your
                                first trip.
                            </p>
                            <Link href="/trips/new">
                                <Button>New trip</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 grid-cols-1">
                        {sortedTrips.slice(0, 6).map((trip, key) => (
                            <Link href={`/trips/${trip.id}`} key={trip.id}>
                                <Card className="h-full hover:shadow-md transition-shadow">
                                    <CardHeader>
                                        <CardTitle className="line-clamp-1">
                                            {trip.title}
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent>
                                        <p className="text-sm line-clamp-2 mb-2">
                                            {trip.description}
                                        </p>
                                        <p className="text-sm">
                                            {" "}
                                            {new Date(
                                                trip.startDate
                                            ).toLocaleDateString()}{" "}
                                            - {""}
                                            {new Date(
                                                trip.endDate
                                            ).toLocaleDateString()}
                                        </p>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TripsPage;
