"use client";

import { Trip, Location } from "@/app/generated/prisma";
import Image from "next/image";
import { Calendar, MapPin, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/Button";
import { Tabs, TabsTrigger, TabsList, TabsContent } from "./ui/Tabs";
import { useState } from "react";
import dynamic from "next/dynamic";
import SortableItinerary from "./SortableItinerary";
const Map = dynamic(() => import("./Map"), {
    loading: () => <p>Loading...</p>,
    ssr: false,
});
export type TripWithLocation = Trip & {
    locations: Location[];
};

interface TripDetailsProps {
    trip: TripWithLocation;
}

export default function TripDetails({ trip }: TripDetailsProps) {
    const [activeTab, setActiveTab] = useState("overview");

    return (
        <div className="container mx-auto px-4 py-8 space-y-8 overflow-hidden">
            {trip.imageUrl && (
                <div>
                    {" "}
                    <Image
                        src={trip.imageUrl}
                        alt={trip.title}
                        className="object-cover rounded-md w-full"
                        height={100}
                        width={500}
                        priority
                    />
                </div>
            )}

            <div className="bg-white p-6 shadow rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
                        {trip.title}
                    </h1>

                    <div className="flex items-center text-gray-500">
                        <Calendar className="size-4 mr-2" />
                        <p className="text-lg">
                            {trip.startDate.toLocaleDateString()} -{" "}
                            {trip.endDate.toLocaleDateString()}
                        </p>
                    </div>
                </div>

                <div className="mt-4 md:mt-0">
                    <Link
                        href={`/trips/${trip.id}/itinerary/new`}
                        className="cursor-pointer"
                    >
                        <Button>
                            <Plus className="size-4" />
                            Add location
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="bg-white p-6 shadow rounded-lg">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="mb-6">
                        <TabsTrigger value="overview" className="text-lg">
                            Overview
                        </TabsTrigger>
                        <TabsTrigger value="itinerary" className="text-lg">
                            Itinerary
                        </TabsTrigger>
                        <TabsTrigger value="map" className="text-lg">
                            Map
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="">
                                <h2 className="text-2xl font-semibold mb-4">
                                    Trip Summary
                                </h2>

                                <div className="space-y-4">
                                    <div className="flex items-start">
                                        <Calendar className="size-6 mr-3 text-gray-600" />

                                        <div>
                                            <p className="font-medium text-gray-700">
                                                Dates
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {trip.startDate.toLocaleDateString()}{" "}
                                                -{" "}
                                                {trip.endDate.toLocaleDateString()}
                                                <br />
                                                {`${Math.round(
                                                    (trip.endDate.getTime() -
                                                        trip.startDate.getTime()) /
                                                        (1000 * 60 * 60 * 24)
                                                )} Day(s)`}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <MapPin className="size-6 mr-3 text-gray-500" />
                                    <div>
                                        <p>Destinations</p>
                                        <p>
                                            {trip.locations.length}{" "}
                                            {trip.locations.length > 1
                                                ? "Location"
                                                : "Locations"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="h-72 rounded-lg overflow-hidden shadow">
                                <Map itineraries={trip.locations} />
                            </div>

                            {trip.locations.length === 0 && (
                                <div className="text-center p-4">
                                    <p>Add locations to see them on the map</p>
                                    <Link
                                        href={`/trips/${trip.id}/itinerary/new`}
                                    >
                                        <Button>
                                            <Plus className="size4" />
                                            Add Location
                                        </Button>
                                    </Link>
                                </div>
                            )}

                            <div>
                                <p className="text-gray-600 leading-relaxed">
                                    {trip.description}
                                </p>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="itinerary" className="space-y-6 w-full">
                        <div className="flex justify-between items-center mb-4 flex-wrap w-full">
                            <h2 className="text-2xl font-semibold mb-4">
                                Full itinerary
                            </h2>

                            {trip.locations.length === 0 ? (
                                <div className="text-center p-4">
                                    <p>Add locations to see them on the map</p>
                                    <Link
                                        href={`/trips/${trip.id}/itinerary/new`}
                                    >
                                        <Button>
                                            <Plus className="size4" />
                                            Add Location
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <SortableItinerary
                                    locations={trip.locations}
                                    tripId={trip.id}
                                />
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value="map">
                        <div className="h-72 rounded-lg overflow-hidden shadow">
                            <Map itineraries={trip.locations} />
                        </div>

                        {trip.locations.length === 0 && (
                            <div className="text-center p-4">
                                <p>Add locations to see them on the map</p>
                                <Link href={`/trips/${trip.id}/itinerary/new`}>
                                    <Button>
                                        <Plus className="size4" />
                                        Add Location
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>

            <div className="text-center">
                <Link href={"/trips"}>
                    <Button>Back to trips</Button>
                </Link>
            </div>
        </div>
    );
}
