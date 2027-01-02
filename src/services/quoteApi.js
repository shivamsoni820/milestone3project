const API_URL = "https://dummyjson.com/quotes/random";


// Fetch Random Motivational Quote

export async function getDailyQuote(signal) {

  try {

    const response = await fetch(API_URL, {
      signal,
    });


    // Check API Response

    if (!response.ok) {

      throw new Error("Failed to fetch quote");
    }


    // Convert Response Into JSON

    const data = await response.json();


    // Validate API Data

    if (!data.quote || !data.author) {

      throw new Error("Invalid quote data");
    }


    return {
      id: data.id,
      quote: data.quote,
      author: data.author,
    };

  } catch (error) {

    if (error.name === "AbortError") {
      throw error;
    }

    console.error("Quote API Error:", error);

    throw new Error("Unable to load quote. Please try again.");
  }
}