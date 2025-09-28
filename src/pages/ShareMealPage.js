import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ImagePicker from '../components/ImagePicker';
import MealsFormSubmit from '../components/MealsFormSubmit';
import { saveMeal } from '../lib/meals';
import './ShareMealPage.css';

export default function ShareMealPage() {
  const navigate = useNavigate();
  const [state, setState] = useState({ message: null });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setState({ message: null });

    try {
      const formData = new FormData(e.target);
      
      // Create meal object from form data
      const meal = {
        title: formData.get('title'),
        summary: formData.get('summary'),
        instructions: formData.get('instructions'),
        creator: formData.get('name'),
        creator_email: formData.get('email'),
        image: formData.get('image')
      };
      
      
      // Save to Supabase
      await saveMeal(meal);
      
      setState({ message: 'Meal shared successfully!' });
      
      // Reset form
      e.target.reset();
      
      // Redirect after success
      setTimeout(() => {
        navigate('/meals');
      }, 2000);
    } catch (error) {
      console.error('Error saving meal:', error);
      setState({ message: `Failed to share meal: ${error.message}. Please try again.` });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header className="header">
        <h1>
          Share your <span className="highlight">favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className="main">
        <form className="form" onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="row">
            <p>
              <label htmlFor="name">Your name</label>
              <input type="text" id="name" name="name" required />
            </p>
            <p>
              <label htmlFor="email">Your email</label>
              <input type="email" id="email" name="email" required />
            </p>
          </div>
          <p>
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" required />
          </p>
          <p>
            <label htmlFor="summary">Short Summary</label>
            <input type="text" id="summary" name="summary" required />
          </p>
          <p>
            <label htmlFor="instructions">Instructions</label>
            <textarea
              id="instructions"
              name="instructions"
              rows="10"
              required
            ></textarea>
          </p>
          <ImagePicker label="Your image" name="image" />
          {state.message && <p className="message">{state.message}</p>}
          <p className="actions">
            <MealsFormSubmit isSubmitting={isSubmitting} />
          </p>
        </form>
      </main>
    </>
  );
}