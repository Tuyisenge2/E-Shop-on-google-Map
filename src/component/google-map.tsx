"use client";
import React from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useRouter } from "next/navigation";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const center = {
  lat: 37.437041393899676,
  lng: -4.191635586788259,
};

const GoogleMapComponent = () => {
  const router = useRouter();
  const markers = [
    {
      place: "Kigali",
      position: { lat: -1.9441, lng: 30.0619 },
    },
    {
      place: "wieder",
      position: {
        lat: 37.437041393899676,
        lng: -4.191635586788259,
      },
    },
  ];

  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string}
    >
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={10}>
              {markers.map((i) => (
          <Marker
            key={i.place}
            position={i.position}
            onClick={() => {
         router.push(`/store/${i.place}`)
            }}
          />
        ))}{" "}
      </GoogleMap>
    </LoadScript>
  );
};

export default GoogleMapComponent;
