import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './ImageSlideshow.css';

// Supabase Storage URLs for images
const getSupabaseImageUrl = (imageName) => {
  const { data } = supabase.storage.from('images').getPublicUrl(imageName);
  return data.publicUrl;
};

const images = [
  { image: getSupabaseImageUrl('burger.jpg'), alt: 'A delicious, juicy burger' },
  { image: getSupabaseImageUrl('curry.jpg'), alt: 'A delicious, spicy curry' },
  { image: getSupabaseImageUrl('dumplings.jpg'), alt: 'Steamed dumplings' },
  { image: getSupabaseImageUrl('macncheese.jpg'), alt: 'Mac and cheese' },
  { image: getSupabaseImageUrl('pizza.jpg'), alt: 'A delicious pizza' },
  { image: getSupabaseImageUrl('schnitzel.jpg'), alt: 'A delicious schnitzel' },
  { image: getSupabaseImageUrl('tomato-salad.jpg'), alt: 'A delicious tomato salad' },
  { image: getSupabaseImageUrl('paneer-tikka.png'), alt: 'Delicious paneer tikka' },
  { image: getSupabaseImageUrl('spicy-paneer-tikka.jpeg'), alt: 'Spicy paneer tikka' },
  { image: getSupabaseImageUrl('sev-bhaji.jpeg'), alt: 'Traditional sev bhaji' },
  { image: getSupabaseImageUrl('bendi.jpg'), alt: 'Fresh okra curry' },
  { image: getSupabaseImageUrl('anda-kadipatta.jpeg'), alt: 'Egg curry with curry leaves' },
];

function ImageSlideshow() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex < images.length - 1 ? prevIndex + 1 : 0
      );
    }, 3000); // Increased interval for better viewing

    return () => clearInterval(interval);
  }, []);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div className="slideshow">
      {images.map((image, index) => (
        <img
          key={index}
          src={image.image}
          className={`${index === currentImageIndex ? 'active' : ''} ${isLoaded ? 'loaded' : ''}`}
          alt={image.alt}
          loading="lazy"
          onLoad={handleImageLoad}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center'
          }}
        />
      ))}
    </div>
  );
}

export default ImageSlideshow;

