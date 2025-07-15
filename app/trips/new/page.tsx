"use client";

import React, { useState, useTransition } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { createTrip } from "@/lib/actions/create-trip";
import { UploadButton } from "@/lib/uploadThing";
import Image from "next/image";

const CreateNewTripPage = () => {
    const [isPending, startTransition] = useTransition();
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    return (
        <div className="max-w-lg mx-auto mt-10">
            <Card>
                <CardHeader>New trip</CardHeader>

                <CardContent>
                    <form
                        className="space-y-6"
                        action={(formData: FormData) => {
                            if (imageUrl) {
                                formData.append("image-url", imageUrl);
                            }
                            startTransition(() => {
                                createTrip(formData);
                            });
                        }}
                    >
                        <div className="">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                placeholder="Japan trip"
                                className={cn(
                                    "w-full border border-gray-300 px-3 py-2",
                                    "rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                )}
                                required
                            />
                        </div>
                        <div className="">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Description
                            </label>
                            <textarea
                                name="description"
                                placeholder="Trip description"
                                className={cn(
                                    "w-full border border-gray-300 px-3 py-2",
                                    "rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                )}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Start date
                                </label>
                                <input
                                    type="date"
                                    name="start-date"
                                    className={cn(
                                        "w-full border border-gray-300 px-3 py-2",
                                        "rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    )}
                                />
                            </div>
                            <div className="">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    End date
                                </label>
                                <input
                                    type="date"
                                    name="end-date"
                                    className={cn(
                                        "w-full border border-gray-300 px-3 py-2",
                                        "rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    )}
                                />
                            </div>
                        </div>

                        <div className="">
                            <label>Trip image</label>

                            {imageUrl && (
                                <Image
                                    src={imageUrl}
                                    alt="Trip preview"
                                    className="w-full mb-4 rounded-md mx-h-48 object-cover"
                                    width={300}
                                    height={100}
                                />
                            )}
                            <UploadButton
                                endpoint="imageUploader"
                                onUploadError={(error: Error) =>
                                    console.error(
                                        "UPLOAD ERROR: ",
                                        error.message
                                    )
                                }
                                onClientUploadComplete={(res) => {
                                    if (res && res[0].ufsUrl) {
                                        setImageUrl(res[0].ufsUrl);
                                    }
                                }}
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={isPending}
                            className="w-full"
                        >
                            {isPending ? "Creating..." : "Create trip"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default CreateNewTripPage;
