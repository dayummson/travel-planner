"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Location } from "@/app/generated/prisma";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default marker icon in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Dynamically import MapContainer, TileLayer, Marker, and Popup to avoid SSR issues
const MapContainer = dynamic(
    () => import("react-leaflet").then((mod) => mod.MapContainer),
    { ssr: false }
);
const TileLayer = dynamic(
    () => import("react-leaflet").then((mod) => mod.TileLayer),
    { ssr: false }
);
const Marker = dynamic(
    () => import("react-leaflet").then((mod) => mod.Marker),
    { ssr: false }
);
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
    ssr: false,
});

interface MapProps {
    itineraries: Location[];
}

export default function Map({ itineraries }: MapProps) {
    const [isMounted, setIsMounted] = useState(false);

    // Ensure the component is mounted on the client side
    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null; // Prevent rendering on server
    }

    if (itineraries.length === 0) {
        return <div>No locations</div>;
    }

    // Validate the first location's coordinates
    const center = {
        lat: itineraries[0].lat,
        lng: itineraries[0].lng,
    };

    return (
        <div style={{ height: "500px", width: "100%" }}>
            <MapContainer
                center={[center.lat, center.lng]}
                zoom={15}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='© <a href="https://osm.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {itineraries.map((location, key) => {
                    // Skip invalid coordinates
                    if (
                        !location.lat ||
                        !location.lng ||
                        isNaN(location.lat) ||
                        isNaN(location.lng)
                    ) {
                        console.warn(
                            `Invalid coordinates for location: ${location.locationTitle}`
                        );

                        return null;
                    }
                    return (
                        <Marker
                            key={key}
                            position={[location.lat, location.lng]}
                        >
                            <Popup>{location.locationTitle}</Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}
