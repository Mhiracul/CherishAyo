import { Check, X } from "lucide-react";
export default function Toast({ message, onClose }) {if(!message)return null;return <div className="toast"><Check size={17}/>{message}<button onClick={onClose}><X size={15}/></button></div>;}
