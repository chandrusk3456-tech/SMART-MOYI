import axios from "axios";

export const aiService = {
  async transcribeAudio(fileBuffer: Buffer): Promise<{ text: string; language: string }> {
    console.log(`[AI Voice] Processing voice recording file buffer (${fileBuffer.length} bytes)`);
    console.log(`[AI Voice] Running noise reduction and bandpass compression filters...`);
    
    // Simulate Whisper transcriptions:
    const transcripts = [
      { text: "சண்முகம் பிள்ளை மதுரையிலிருந்து ஐந்தாயிரம் ரூபாய் வழங்கினார்", language: "Tamil" },
      { text: "Ramanathan from Madurai contributed two thousand rupees", language: "English" },
      { text: "चेन्नई से राजेश कुमार ने दस हज़ार रुपये का योगदान दिया", language: "Hindi" }
    ];
    
    // Pick one at random for the simulation
    const pick = transcripts[Math.floor(Math.random() * transcripts.length)];
    return pick;
  },

  async translateToTamil(text: string, sourceLang: string): Promise<string> {
    if (sourceLang.toLowerCase() === "tamil") {
      return text;
    }
    
    console.log(`[AI Translate] Translating "${text}" from ${sourceLang} to Tamil`);
    
    // Simple mock translation mapper for simulation phrases
    if (text.includes("Ramanathan")) {
      return "இராமநாதன் மதுரையிலிருந்து இரண்டு ஆயிரம் ரூபாய் வழங்கினார்";
    }
    if (text.includes("राजेश")) {
      return "ராஜேஷ் குமார் சென்னையிலிருந்து பத்து ஆயிரம் ரூபாய் வழங்கினார்";
    }
    
    return "மொழிபெயர்ப்பு செய்யப்பட்டது: " + text;
  }
};
