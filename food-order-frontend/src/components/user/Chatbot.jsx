import { useState } from "react";

export default function Chatbot() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const foodMenu = {
    pizza: { name: "Pizza", price: 250 },
    burger: { name: "Burger", price: 150 },
    pasta: { name: "Pasta", price: 200 },
    dosa: { name: "Masala Dosa", price: 140 },
    idli: { name: "Idli Sambar", price: 120 },
    naan: { name: "Butter Naan", price: 40 },
    dal: { name: "Dal Tadka", price: 180 },
    curry: { name: "Chicken Curry", price: 260 },
    biryani: { name: "Chicken Biryani", price: 280 },
    samosa: { name: "Samosa", price: 50 },
    pav: { name: "Vada Pav", price: 50 },
    momos: { name: "Veg Momos", price: 160 },
    manchurian: { name: "Veg Manchurian", price: 160 },
    noodles: { name: "Chicken Noodles", price: 190 },
    cake: { name: "Chocolate Cake", price: 160 }
  };

  const sendMessage = () => {

    if (!input.trim()) return;

    const text = input.toLowerCase();
    const userMessage = { sender: "user", text: input };

    let botReply = "Sorry, I didn't understand.";

    if (text.includes("hi") || text.includes("hello")) {
      botReply = "👋 Hello! How can I help you today?";
    }

    else if (text.includes("good morning")) {
      botReply = "🌅 Good Morning! What would you like to eat?";
    }

    else if (text.includes("good evening")) {
      botReply = "🌙 Good Evening! Hungry?";
    }

    else if (text.startsWith("add")) {

      for (let key in foodMenu) {

        if (text.includes(key)) {

          const item = foodMenu[key];

          let cart = JSON.parse(localStorage.getItem("cart")) || [];

          cart.push({
            name: item.name,
            price: item.price
          });

          localStorage.setItem("cart", JSON.stringify(cart));

          botReply = `${item.name} added to cart 🛒`;

          break;
        }
      }
    }

    else {

      for (let key in foodMenu) {

        if (text.includes(key)) {

          const item = foodMenu[key];
          botReply = `${item.name} costs ₹${item.price}`;
          break;
        }
      }
    }

    const botMessage = { sender: "bot", text: botReply };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (

    <div style={styles.page}>

      {/* Emoji Background */}
      <div style={styles.emojiLayer}>

        <span style={{...styles.emoji, top:"5%", left:"10%"}}>🍕</span>
        <span style={{...styles.emoji, top:"15%", left:"75%"}}>🍔</span>
        <span style={{...styles.emoji, top:"35%", left:"20%"}}>🍜</span>
        <span style={{...styles.emoji, top:"50%", left:"85%"}}>🍟</span>
        <span style={{...styles.emoji, top:"70%", left:"15%"}}>🍔</span>
        <span style={{...styles.emoji, top:"80%", left:"60%"}}>🍕</span>
        <span style={{...styles.emoji, top:"40%", left:"60%"}}>🍜</span>
        <span style={{...styles.emoji, top:"60%", left:"40%"}}>🍟</span>
        <span style={{...styles.emoji, top:"25%", left:"45%"}}>🍕</span>
        <span style={{...styles.emoji, top:"85%", left:"80%"}}>🍔</span>

      </div>

      {/* Chatbot */}
      <div style={styles.chatbox}>

        <h3 style={styles.header}>🤖 Food Assistant</h3>

        <div style={styles.messages}>
          {messages.map((msg, index) => (
            <div
              key={index}
              style={
                msg.sender === "user"
                  ? styles.userMessage
                  : styles.botMessage
              }
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div style={styles.inputArea}>

          <input
            style={styles.input}
            placeholder="Ask about food..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button style={styles.button} onClick={sendMessage}>
            Send
          </button>

        </div>

      </div>

      {/* AI Image Section */}
      <div style={styles.imageContainer}>

        <img
          src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
          alt="AI Assistant"
          style={styles.image}
        />

        <h3 style={{marginTop:"15px"}}>Smart Food Assistant</h3>

        <p style={styles.description}>
          Ask about food prices or add items to your cart instantly.
        </p>

      </div>

    </div>
  );
}

const styles = {

  page:{
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    gap:"70px",
    height:"80vh",
    position:"relative",
    overflow:"hidden"
  },

  emojiLayer:{
    position:"absolute",
    width:"100%",
    height:"100%",
    top:0,
    left:0,
    pointerEvents:"none"
  },

  emoji:{
    position:"absolute",
    fontSize:"60px",
    opacity:"0.35"
  },

  chatbox:{
    width:"360px",
    height:"420px",
    background:"#ffffff",
    borderRadius:"12px",
    boxShadow:"0 10px 25px rgba(0,0,0,0.15)",
    padding:"20px",
    display:"flex",
    flexDirection:"column",
    zIndex:2
  },

  header:{
    fontSize:"18px",
    fontWeight:"bold",
    marginBottom:"10px"
  },

  messages:{
    flex:1,
    overflowY:"auto",
    marginBottom:"10px"
  },

  userMessage:{
    background:"#ff7a18",
    color:"white",
    padding:"8px 12px",
    borderRadius:"10px",
    marginBottom:"8px",
    alignSelf:"flex-end",
    maxWidth:"70%"
  },

  botMessage:{
    background:"#e2e8f0",
    padding:"8px 12px",
    borderRadius:"10px",
    marginBottom:"8px",
    maxWidth:"70%"
  },

  inputArea:{
    display:"flex",
    gap:"8px"
  },

  input:{
    flex:1,
    padding:"8px",
    borderRadius:"6px",
    border:"1px solid #ccc"
  },

  button:{
    padding:"8px 12px",
    background:"#ff7a18",
    color:"white",
    border:"none",
    borderRadius:"6px",
    cursor:"pointer"
  },

  imageContainer:{
    display:"flex",
    flexDirection:"column",
    alignItems:"center",
    width:"250px",
    zIndex:2
  },

  image:{
    width:"180px"
  },

  description:{
    textAlign:"center",
    maxWidth:"220px"
  }

};