// WhatsAppButton.jsx
import { FaWhatsapp } from "react-icons/fa"
import "../css/WhatsappButton.css"

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917667363767" // यहां अपना WhatsApp नंबर डालें (91 = India code)
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp size={30} />
    </a>
  )
}
