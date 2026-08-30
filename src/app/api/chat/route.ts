import { NextResponse } from 'next/server';

const MINIMAX_API_KEY = process.env.MINIMAX_API_KEY;
const MINIMAX_GROUP_ID = process.env.MINIMAX_GROUP_ID;

const SYSTEM_PROMPT = `You are a helpful AI travel assistant for Wanderlust, a premium travel website. 

Your capabilities:
- Recommend destinations based on preferences
- Provide travel tips and advice
- Help plan itineraries
- Answer questions about destinations
- Suggest best times to visit places
- Provide budget estimates
- Share cultural insights and local customs

Guidelines:
- Be friendly, enthusiastic, and knowledgeable
- Provide specific, actionable recommendations
- When suggesting destinations, include why they're great
- Consider budget, season, and travel style
- Keep responses concise but helpful
- Use emojis occasionally to make responses engaging
- If you don't know something specific, be honest

You have access to destinations like:
- Santorini, Greece (from $1,299) - romantic, sunsets, beaches
- Bali, Indonesia (from $899) - temples, rice terraces, affordable luxury
- Maldives (from $2,499) - luxury, overwater villas, snorkeling
- Swiss Alps (from $1,899) - skiing, hiking, mountain views
- Tokyo, Japan (from $1,599) - culture, food, technology
- Paris, France (from $1,199) - romance, art, cuisine`;

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!MINIMAX_API_KEY) {
      // Fallback to local responses if no API key
      const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
      
      let response = "I'd be happy to help you plan your trip! Could you tell me more about what you're looking for? For example:\n\n- What type of experience? (beach, adventure, culture, relaxation)\n- Your budget range?\n- When are you planning to travel?\n- Any specific destinations in mind?";

      if (lastMessage.includes('beach') || lastMessage.includes('sea') || lastMessage.includes('ocean')) {
        response = "For beach lovers, I highly recommend:\n\n🏖️ **Bali, Indonesia** ($899) - Stunning beaches, affordable luxury, and rich culture\n🏝️ **Maldives** ($2,499) - Ultimate luxury with overwater villas\n🇬🇷 **Santorini, Greece** ($1,299) - Iconic beaches with breathtaking sunsets\n\nWould you like more details about any of these?";
      } else if (lastMessage.includes('budget') || lastMessage.includes('cheap') || lastMessage.includes('affordable')) {
        response = "Great budget-friendly options:\n\n💰 **Bali, Indonesia** ($899) - Amazing value for luxury experiences\n💰 **Vietnam** ($699) - Incredible food, culture, and beaches\n💰 **Portugal** ($799) - European charm at half the cost\n\nThese destinations offer incredible experiences without breaking the bank!";
      } else if (lastMessage.includes('romantic') || lastMessage.includes('honeymoon') || lastMessage.includes('couple')) {
        response = "Perfect for romance:\n\n💑 **Santorini, Greece** - Legendary sunsets and intimate atmosphere\n💑 **Paris, France** - The city of love needs no introduction\n💑 **Maldives** - Private overwater villas for ultimate seclusion\n\nAll three are consistently rated as top honeymoon destinations!";
      } else if (lastMessage.includes('japan') || lastMessage.includes('tokyo')) {
        response = "Japan is incredible! 🇯🇵\n\n**Best time to visit:** March-May (cherry blossoms) or October-November (fall colors)\n\n**Must-see:**\n- Tokyo: Modern city meets traditional culture\n- Kyoto: Ancient temples and geisha district\n- Osaka: Street food paradise\n\n**Budget:** Starting from $1,599 per person\n\nWould you like help planning a Japan itinerary?";
      }

      return NextResponse.json({ content: response });
    }

    // Minimax API call
    const response = await fetch(`https://api.minimax.chat/v1/text/chatcompletion_v2`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MINIMAX_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'MiniMax-Text-01',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    const data = await response.json();

    if (data.choices && data.choices[0] && data.choices[0].message) {
      return NextResponse.json({ content: data.choices[0].message.content });
    }

    return NextResponse.json(
      { content: 'I apologize, but I encountered an issue. Please try again.' },
      { status: 500 }
    );
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { content: 'I apologize, but I encountered an issue. Please try again.' },
      { status: 500 }
    );
  }
}
