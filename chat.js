function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBody = document.getElementById("chat-body");

  const userText = input.value.trim();
  if (!userText) return;

  // Show user message
  const userMsg = document.createElement("div");
  userMsg.className = "user-message";
  userMsg.textContent = userText;
  chatBody.appendChild(userMsg);

  // Generate bot response
  const botMsg = document.createElement("div");
  botMsg.className = "bot-message";
  botMsg.textContent = getBotResponse(userText);
  chatBody.appendChild(botMsg);

  input.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotResponse(input) {
  input = input.toLowerCase();

  // Travel tips
  if (input.includes("tips") || input.includes("advice")) {
    return "Travel tips: Pack light, carry a power bank, keep copies of your passport, learn basic local phrases, and always check visa requirements. Stay hydrated and respect local customs!";
  }

  // Hotel booking
  if (input.includes("hotel") || input.includes("booking")) {
    return "For hotels, check our Hotels page or use sites like Booking.com. Look for reviews, location, and amenities. Book early for best rates!";
  }

  // Weather
  if (input.includes("weather")) {
    return "Check the Weather page for current forecasts. Pack accordingly - layers are key for changing conditions!";
  }

  // City-specific responses with more info
  if (input.includes("paris")) {
    return "Paris: City of lights! Visit Eiffel Tower, Louvre Museum, Notre-Dame. Best time: Spring/Autumn. Try croissants and wine. Metro is efficient.";
  }
  if (input.includes("tokyo")) {
    return "Tokyo: Tech meets tradition. Explore Shibuya, temples, sushi spots. Best time: March-May. Use JR Pass for trains. Try ramen and karaoke.";
  }
  if (input.includes("new york")) {
    return "New York: The Big Apple! Times Square, Central Park, Statue of Liberty. Best time: April-June/Sept-Oct. Subway is fast but crowded.";
  }
  if (input.includes("london")) {
    return "London: Historic and modern. Big Ben, Thames, British Museum. Best time: May-Sept. Oyster card for transport. Pubs and afternoon tea!";
  }
  if (input.includes("singapore")) {
    return "Singapore: Clean and green. Marina Bay, Gardens by the Bay. Best time: Feb-April/June-Aug. Hawker centers for amazing food.";
  }
  if (input.includes("dubai")) {
    return "Dubai: Luxury in the desert. Burj Khalifa, Burj Al Arab. Best time: Nov-March. Shopping malls, desert safaris. Stay hydrated!";
  }
  if (input.includes("rome")) {
    return "Rome: Eternal city! Colosseum, Vatican, Trevi Fountain. Best time: April-May/Sept-Oct. Walk everywhere, gelato is life.";
  }
  if (input.includes("barcelona")) {
    return "Barcelona: Gaudí's playground. Sagrada Familia, Park Güell. Best time: May-June/Sept-Oct. Beaches, tapas, vibrant nightlife.";
  }
  if (input.includes("amsterdam")) {
    return "Amsterdam: Canals and bikes. Anne Frank House, Vondelpark. Best time: April-May/Sept-Oct. Bikes everywhere, legal cafes.";
  }
  if (input.includes("bangkok")) {
    return "Bangkok: Bustling capital. Grand Palace, Wat Arun. Best time: Nov-Feb. Street food heaven, tuk-tuks for transport.";
  }
  if (input.includes("sydney")) {
    return "Sydney: Harbour city. Opera House, Harbour Bridge. Best time: Sept-Nov. Beaches, koalas, great coffee culture.";
  }
  if (input.includes("mumbai")) {
    return "Mumbai: Bollywood dreams. Gateway of India, Marine Drive. Best time: Nov-May. Diverse food, local trains, vibrant markets.";
  }
  if (input.includes("delhi")) {
    return "Delhi: Historic heart. Red Fort, India Gate. Best time: Oct-March. Street food, rickshaws, Mughal architecture.";
  }
  if (input.includes("cape town")) {
    return "Cape Town: Scenic beauty. Table Mountain, Cape Point. Best time: Nov-March. Wine regions, penguins, diverse cuisine.";
  }
  if (input.includes("rio")) {
    return "Rio: Carnival spirit. Christ the Redeemer, Copacabana. Best time: Dec-March. Beaches, samba, stunning views.";
  }
  if (input.includes("istanbul")) {
    return "Istanbul: Bridge between worlds. Hagia Sophia, Grand Bazaar. Best time: April-June/Sept-Oct. Kebabs, Bosphorus cruises.";
  }
  if (input.includes("berlin")) {
    return "Berlin: Edgy history. Berlin Wall, Brandenburg Gate. Best time: May-Sept. Street art, beer gardens, techno clubs.";
  }
  if (input.includes("vienna")) {
    return "Vienna: Musical elegance. Schönbrunn Palace, Opera House. Best time: April-June/Sept-Oct. Classical music, Sachertorte.";
  }
  if (input.includes("prague")) {
    return "Prague: Fairy tale city. Prague Castle, Charles Bridge. Best time: May-Sept. Beer, architecture, affordable charm.";
  }
  if (input.includes("budapest")) {
    return "Budapest: Thermal baths. Buda Castle, Parliament. Best time: April-June/Sept-Oct. Thermal spas, ruin bars, paprika.";
  }
  if (input.includes("madrid")) {
    return "Madrid: Passionate capital. Prado Museum, Retiro Park. Best time: May-June/Sept-Oct. Tapas, flamenco, late nights.";
  }
  if (input.includes("lisbon")) {
    return "Lisbon: Hills and charm. Belém Tower, Alfama. Best time: May-June/Sept-Oct. Pastéis de nata, trams, Atlantic views.";
  }
  if (input.includes("athens")) {
    return "Athens: Ancient wisdom. Acropolis, Plaka. Best time: April-May/Sept-Oct. History, souvlaki, Mediterranean climate.";
  }
  if (input.includes("cairo")) {
    return "Cairo: Nile's gift. Pyramids, Egyptian Museum. Best time: Nov-Feb. Bazaar shopping, felafel, desert excursions.";
  }
  if (input.includes("mexico city")) {
    return "Mexico City: Vibrant chaos. Zócalo, Chapultepec. Best time: Nov-April. Street food, museums, Aztec ruins.";
  }
  if (input.includes("buenos aires")) {
    return "Buenos Aires: Tango beats. La Boca, Recoleta. Best time: Oct-March. Steak, wine, European architecture.";
  }
  if (input.includes("são paulo")) {
    return "São Paulo: Cultural hub. Paulista Avenue, museums. Best time: Feb-Aug. Diverse food, street art, coffee culture.";
  }
  if (input.includes("seoul")) {
    return "Seoul: K-pop energy. Gyeongbokgung, Myeongdong. Best time: April-May/Sept-Oct. KBBQ, palaces, high-tech vibes.";
  }
  if (input.includes("shanghai")) {
    return "Shanghai: Future meets past. Bund, Yu Garden. Best time: April-May/Sept-Oct. Dumplings, skyline, silk markets.";
  }
  if (input.includes("beijing")) {
    return "Beijing: Imperial glory. Forbidden City, Great Wall. Best time: April-May/Sept-Oct. Peking duck, hutongs, temples.";
  }
  if (input.includes("hong kong")) {
    return "Hong Kong: Island energy. Victoria Peak, Temple Street. Best time: Oct-Dec. Dim sum, markets, harbor views.";
  }
  if (input.includes("milan")) {
    return "Milan: Fashion forward. Duomo, Last Supper. Best time: April-May/Sept-Oct. Shopping, risotto, opera.";
  }
  if (input.includes("munich")) {
    return "Munich: Bavarian charm. Marienplatz, beer halls. Best time: May-Sept. Oktoberfest, pretzels, alpine views.";
  }
  if (input.includes("zurich")) {
    return "Zurich: Swiss precision. Lake Zurich, Old Town. Best time: May-Sept. Chocolate, watches, scenic walks.";
  }
  if (input.includes("copenhagen")) {
    return "Copenhagen: Hygge haven. Tivoli, Little Mermaid. Best time: May-Sept. Bikes, smørrebrød, design museums.";
  }
  if (input.includes("stockholm")) {
    return "Stockholm: Nordic beauty. Gamla Stan, archipelago. Best time: June-Aug. Seafood, fika, modern design.";
  }
  if (input.includes("oslo")) {
    return "Oslo: Fjord charm. Viking Ship Museum, Opera House. Best time: June-Aug. Nature, salmon, contemporary art.";
  }
  if (input.includes("helsinki")) {
    return "Helsinki: Design capital. Suomenlinna, Design Museum. Best time: June-Aug. Saunas, salmon soup, archipelago.";
  }
  if (input.includes("reykjavik")) {
    return "Reykjavik: Northern lights. Hallgrímskirkja, Blue Lagoon. Best time: May-Sept. Geysers, puffins, midnight sun.";
  }
  if (input.includes("auckland")) {
    return "Auckland: City of sails. Sky Tower, Auckland Museum. Best time: Dec-March. Beaches, Maori culture, vineyards.";
  }
  if (input.includes("vancouver")) {
    return "Vancouver: Mountain ocean. Stanley Park, Granville Island. Best time: May-Sept. Hiking, seafood, diverse neighborhoods.";
  }
  if (input.includes("toronto")) {
    return "Toronto: Multicultural mosaic. CN Tower, Distillery District. Best time: May-Sept. Poutine, museums, lake views.";
  }
  if (input.includes("montreal")) {
    return "Montreal: French flair. Old Montreal, Mount Royal. Best time: June-Aug. Poutine, festivals, historic charm.";
  }
  if (input.includes("boston")) {
    return "Boston: Revolutionary roots. Freedom Trail, Harvard. Best time: May-June/Sept-Oct. History, seafood, sports.";
  }
  if (input.includes("chicago")) {
    return "Chicago: Windy city. Willis Tower, Millennium Park. Best time: May-Sept. Deep dish pizza, architecture, jazz.";
  }
  if (input.includes("los angeles")) {
    return "Los Angeles: Entertainment capital. Hollywood, Santa Monica. Best time: March-May/Nov. Beaches, movies, diverse food.";
  }
  if (input.includes("san francisco")) {
    return "San Francisco: Foggy hills. Golden Gate, Alcatraz. Best time: May-June/Sept-Oct. Cable cars, sourdough, tech scene.";
  }
  if (input.includes("miami")) {
    return "Miami: Tropical paradise. South Beach, Art Deco. Best time: Dec-April. Latin culture, nightlife, Everglades nearby.";
  }
  if (input.includes("seattle")) {
    return "Seattle: Emerald city. Space Needle, Pike Place. Best time: June-Aug. Coffee, music, outdoor adventures.";
  }
  if (input.includes("philadelphia")) {
    return "Philadelphia: City of brotherly love. Liberty Bell, cheesesteaks. Best time: May-June/Sept-Oct. History, sports, food.";
  }
  if (input.includes("houston")) {
    return "Houston: Space city. NASA, Museum District. Best time: Feb-March/Oct-Nov. BBQ, diverse cuisine, rodeos.";
  }
  if (input.includes("atlanta")) {
    return "Atlanta: Southern hospitality. World of Coca-Cola, Martin Luther King Jr. sites. Best time: April-May/Sept-Oct. Peaches, history.";
  }

  return "Sorry, I don't have info on that yet. Try asking about a specific city or 'travel tips'!";
}
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = "en-US"; // Change to your preferred language
recognition.interimResults = false;
recognition.maxAlternatives = 1;

function startListening() {
  recognition.start();
}

recognition.onresult = function(event) {
  const transcript = event.results[0][0].transcript;
  document.getElementById("user-input").value = transcript;
  sendMessage(); // Automatically send the spoken input
};


