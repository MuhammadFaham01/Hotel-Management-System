import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/v1";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/room/all`);

        // Sirf images ko array me store kar lo
        const imgArray = data.rooms.map((room) => ({
          id: room._id,
          url: `http://localhost:5000/${room.file}`,
          title: room.title,
        }));

        setImages(imgArray);
      } catch (error) {
        console.error("Error fetching gallery images", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  if (loading) return <h3 className="text-center mt-5">Loading gallery...</h3>;

  return (
    <>
      {/* Back Section */}
      <div className="back_re">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="title">
                <h2>Gallery</h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="gallery">
        <div className="container">
          <div className="row">
            {images.map((img) => (
              <div className="col-md-3 col-sm-6 mb-4" key={img.id}>
                <div className="gallery_img shadow-sm p-2 rounded">
                  <figure>
                    <img
                      src={img.url}
                      alt={img.title}
                      style={{
                        width: "100%",
                        height: "200px",
                        objectFit: "cover",
                        borderRadius: "6px",
                      }}
                    />
                  </figure>
                </div>
              </div>
            ))}

            {images.length === 0 && (
              <p className="text-center mt-4">No images available.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallery;
