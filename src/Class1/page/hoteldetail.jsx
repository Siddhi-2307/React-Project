import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Hoteldetails() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHotel() {
      try {
        const res = await fetch(
          `https://demohotelsapi.pythonanywhere.com/hotels/${id}`
        );

        const result = await res.json();

        setHotel(result.data); // <-- data is inside result.data
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    fetchHotel();
  }, [id]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!hotel) {
    return <h2>Hotel not found</h2>;
  }

  return (
    <div
      style={{
        padding: "40px",
        color: "white",
        backgroundColor: "#222",
        minHeight: "100vh",
      }}
    >
      <h1>{hotel.name}</h1>

      <h2>₹ {hotel.price}</h2>

      <p>
        ⭐ <b>{hotel.rating}</b>
      </p>

      <p>
        📍 <b>{hotel.location}</b>
      </p>

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        style={{
          width: "700px",
          height: "420px",
          objectFit: "cover",
          borderRadius: "12px",
          marginTop: "20px",
        }}
      />

      <h2 style={{ marginTop: "30px" }}>Description</h2>

      <p>{hotel.description}</p>

      <h2 style={{ marginTop: "40px" }}>Hotel Gallery</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {hotel.photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Hotel ${index + 1}`}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
        ))}
      </div>
    </div>
  );
}