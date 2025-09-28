import { supabase } from "./supabase";
import slugify from "slugify";
import xss from "xss";

export async function getMeals() {
  try {
    const { data, error } = await supabase.from("meals").select("*");
    if (error) {
      console.error("Fetch meals error:", error);
      // Return sample data if Supabase fails
      return getSampleMeals();
    }
    if (!data || data.length === 0) {
      return getSampleMeals();
    }
    return data;
  } catch (err) {
    console.error("Supabase connection error:", err);
    return getSampleMeals();
  }
}

// Sample data for when Supabase is not available
function getSampleMeals() {
  // Get Supabase Storage URLs for images
  const getSupabaseImageUrl = (imageName) => {
    const { data } = supabase.storage.from('images').getPublicUrl(imageName);
    return data.publicUrl;
  };

  return [
    {
      id: 1,
      title: "Delicious Burger",
      slug: "delicious-burger",
      image: getSupabaseImageUrl('burger.jpg'),
      summary: "A mouth-watering burger with fresh ingredients and perfect seasoning. Perfect for a weekend BBQ or casual dinner.",
      creator: "Chef John",
      creator_email: "john@example.com",
      instructions: "1. Prepare the patty with ground beef, salt, and pepper\n2. Cook on grill for 4-5 minutes each side\n3. Add lettuce, tomato, and cheese\n4. Serve hot with fries"
    },
    {
      id: 2,
      title: "Spicy Curry",
      slug: "spicy-curry",
      image: getSupabaseImageUrl('curry.jpg'),
      summary: "Aromatic and spicy curry that will warm your soul. Made with traditional spices and fresh vegetables.",
      creator: "Chef Maria",
      creator_email: "maria@example.com",
      instructions: "1. Heat oil in large pan\n2. Add onions and garlic, cook until golden\n3. Add curry powder and vegetables\n4. Simmer for 20 minutes until tender"
    },
    {
      id: 3,
      title: "Steamed Dumplings",
      slug: "steamed-dumplings",
      image: getSupabaseImageUrl('dumplings.jpg'),
      summary: "Soft and tender dumplings filled with delicious meat and vegetables. A perfect appetizer or main course.",
      creator: "Chef Li",
      creator_email: "li@example.com",
      instructions: "1. Prepare filling with ground pork and vegetables\n2. Wrap in thin dumpling dough\n3. Steam for 15 minutes until cooked through\n4. Serve with soy sauce and chili oil"
    },
    {
      id: 4,
      title: "Mac and Cheese",
      slug: "mac-and-cheese",
      image: getSupabaseImageUrl('macncheese.jpg'),
      summary: "Creamy and cheesy macaroni that's perfect for comfort food. Made with three types of cheese for maximum flavor.",
      creator: "Chef Sarah",
      creator_email: "sarah@example.com",
      instructions: "1. Boil pasta until al dente\n2. Make cheese sauce with cheddar, mozzarella, and parmesan\n3. Combine pasta and sauce in baking dish\n4. Bake at 350°F for 20 minutes until golden"
    },
    {
      id: 5,
      title: "Margherita Pizza",
      slug: "margherita-pizza",
      image: getSupabaseImageUrl('pizza.jpg'),
      summary: "Classic Italian pizza with fresh tomatoes, mozzarella, and basil. Simple ingredients, incredible flavor.",
      creator: "Chef Antonio",
      creator_email: "antonio@example.com",
      instructions: "1. Make pizza dough and let rise for 1 hour\n2. Add tomato sauce and fresh mozzarella\n3. Bake in hot oven at 500°F for 8-10 minutes\n4. Add fresh basil leaves before serving"
    },
    {
      id: 6,
      title: "Crispy Schnitzel",
      slug: "crispy-schnitzel",
      image: getSupabaseImageUrl('schnitzel.jpg'),
      summary: "Golden and crispy breaded cutlet that's perfect with lemon. A traditional German dish that's always a hit.",
      creator: "Chef Hans",
      creator_email: "hans@example.com",
      instructions: "1. Pound meat thin with mallet\n2. Bread with flour, beaten egg, and breadcrumbs\n3. Fry in hot oil until golden brown\n4. Serve with lemon wedges and potato salad"
    },
    {
      id: 7,
      title: "Paneer Tikka",
      slug: "paneer-tikka",
      image: getSupabaseImageUrl('paneer-tikka.png'),
      summary: "Delicious Indian cottage cheese marinated in spices and grilled to perfection. A vegetarian favorite!",
      creator: "Chef Priya",
      creator_email: "priya@example.com",
      instructions: "1. Marinate paneer in yogurt and spices for 30 minutes\n2. Thread onto skewers with vegetables\n3. Grill for 10-12 minutes until golden\n4. Serve with mint chutney and lemon"
    },
    {
      id: 8,
      title: "Spicy Paneer Tikka",
      slug: "spicy-paneer-tikka",
      image: getSupabaseImageUrl('spicy-paneer-tikka.jpeg'),
      summary: "Extra spicy version of the classic paneer tikka with a fiery kick that will tantalize your taste buds.",
      creator: "Chef Raj",
      creator_email: "raj@example.com",
      instructions: "1. Marinate paneer in spicy yogurt mixture\n2. Add extra chili powder and garam masala\n3. Grill until charred and smoky\n4. Serve hot with cooling raita"
    },
    {
      id: 9,
      title: "Sev Bhaji",
      slug: "sev-bhaji",
      image: getSupabaseImageUrl('sev-bhaji.jpeg'),
      summary: "Traditional Maharashtrian dish with crispy sev on a bed of spicy vegetable curry. A perfect comfort food.",
      creator: "Chef Meera",
      creator_email: "meera@example.com",
      instructions: "1. Prepare spicy vegetable curry base\n2. Top with crispy sev (chickpea noodles)\n3. Garnish with fresh coriander\n4. Serve hot with bread or rice"
    },
    {
      id: 10,
      title: "Bendi Curry",
      slug: "bendi-curry",
      image: getSupabaseImageUrl('bendi.jpg'),
      summary: "Fresh okra cooked in aromatic spices with onions and tomatoes. A healthy and delicious vegetable curry.",
      creator: "Chef Suresh",
      creator_email: "suresh@example.com",
      instructions: "1. Cut okra and sauté until slime is reduced\n2. Add onions, tomatoes, and spices\n3. Cook until vegetables are tender\n4. Serve with rice or roti"
    },
    {
      id: 11,
      title: "Anda Kadipatta",
      slug: "anda-kadipatta",
      image: getSupabaseImageUrl('anda-kadipatta.jpeg'),
      summary: "Egg curry with curry leaves - a simple yet flavorful dish that's perfect for any meal of the day.",
      creator: "Chef Anita",
      creator_email: "anita@example.com",
      instructions: "1. Boil eggs and peel them\n2. Make curry base with onions and tomatoes\n3. Add curry leaves and spices\n4. Simmer eggs in curry for 10 minutes"
    },
    {
      id: 12,
      title: "Fresh Tomato Salad",
      slug: "fresh-tomato-salad",
      image: getSupabaseImageUrl('tomato-salad.jpg'),
      summary: "Light and refreshing tomato salad with herbs and a tangy dressing. Perfect as a side dish or light meal.",
      creator: "Chef Elena",
      creator_email: "elena@example.com",
      instructions: "1. Slice fresh tomatoes\n2. Add herbs like basil and oregano\n3. Drizzle with olive oil and vinegar\n4. Season with salt and pepper"
    }
  ];
}

export async function getMeal(slug) {
  try {
    const { data, error } = await supabase
      .from("meals")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !data) {
      console.error("Fetch single meal error:", error);
      // Try to find in sample data
      const sampleMeals = getSampleMeals();
      const sampleMeal = sampleMeals.find(meal => meal.slug === slug);
      return sampleMeal || null;
    }

    return data;
  } catch (err) {
    console.error("Supabase connection error:", err);
    // Try to find in sample data
    const sampleMeals = getSampleMeals();
    const sampleMeal = sampleMeals.find(meal => meal.slug === slug);
    return sampleMeal || null;
  }
}

export async function saveMeal(meal) {
  // Clean up text input
  meal.instructions = xss(meal.instructions);

  // Generate unique slug
  const baseSlug = slugify(meal.title, { lower: true });
  const { data: existingSlugs } = await supabase.from("meals").select("slug");
  const allSlugs = existingSlugs?.map((row) => row.slug) || [];

  let uniqueSlug = baseSlug;
  let counter = 1;
  while (allSlugs.includes(uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }
  meal.slug = uniqueSlug;

  // Upload image to Supabase Storage
  const file = meal.image;
  const extension = file.name.split(".").pop();
  const fileName = `${meal.slug}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from("images")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: true,
      contentType: file.type,
    });

  if (uploadError) {
    console.error("Image upload error:", uploadError);
    throw new Error("Supabase image upload failed");
  }

  // Get public URL of uploaded image
  const { data: publicUrlData } = await supabase.storage
    .from("images")
    .getPublicUrl(fileName);

  meal.image = publicUrlData?.publicUrl;

  // Save meal to DB
  const { error: insertError } = await supabase.from("meals").insert([meal]);

  if (insertError) {
    console.error("Insert meal error:", insertError);
    throw new Error("Inserting meal failed");
  }
}
