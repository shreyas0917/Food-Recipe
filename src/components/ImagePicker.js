import React, { useRef, useState } from 'react';
import './ImagePicker.css';

function ImagePicker({ label, name, onImageChange }) {
  const [pickedImage, setPickedImage] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const imageInput = useRef();

  function handlePickClick() {
    imageInput.current.click();
  }

  function handleImageChange(event) {
    const file = event.target.files[0];
    if (!file) {
      setPickedImage(null);
      setError(null);
      if (onImageChange) onImageChange(null);
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }

    setIsLoading(true);
    setError(null);

    const fileReader = new FileReader();
    fileReader.onload = () => {
      setPickedImage(fileReader.result);
      setIsLoading(false);
      if (onImageChange) onImageChange(fileReader.result);
    };
    fileReader.onerror = () => {
      setError('Failed to load image');
      setIsLoading(false);
    };
    fileReader.readAsDataURL(file);
  }

  return (
    <div className="picker">
      <label htmlFor={name}>{label}</label>
      <div className="controls">
        <div className="preview">
          {isLoading && (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading image...</p>
            </div>
          )}
          {!pickedImage && !isLoading && (
            <div className="placeholder">
              <div className="placeholder-icon">📷</div>
              <p>No image selected</p>
              <p className="placeholder-hint">Click "Pick an Image" to select</p>
            </div>
          )}
          {pickedImage && !isLoading && (
            <img 
              src={pickedImage} 
              alt="Selected recipe image" 
              className="preview-image"
            />
          )}
        </div>
        <div className="input-section">
          <input
            className="input"
            type="file"
            id={name}
            accept="image/png,image/jpeg,image/jpg,image/webp"
            name={name}
            ref={imageInput}
            required
            onChange={handleImageChange}
          />
          <button
            className="button"
            type="button"
            onClick={handlePickClick}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Pick an Image'}
          </button>
          {error && <p className="error-message">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default ImagePicker;
