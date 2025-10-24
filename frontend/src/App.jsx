import { useState, useEffect } from "react";
import ContactList from "./ContactList";
import ContactForm from "./ContactForm";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [isModalOpen, setisModelOpen] = useState(false)
  const [currentContact, setCurrentContact] = useState({})

  useEffect(() => {
    fetchContacts()
  }, []);

  const fetchContacts = async () => {
    const response = await fetch("http://127.0.0.1:5000/contacts"); // get response
    const data = await response.json();
    setContacts(data.contacts);
    
  };

  const closeModel = () =>{
    setisModelOpen(false)
    setCurrentContact({})
  }

  const openCreateModal = () =>{
    if (!isModalOpen) setisModelOpen(true)
  }

  const openEditModal = (contact) =>{
    if (isModalOpen) return
    setCurrentContact(contact)
    setisModelOpen(true)
  }

  const onUpdate = () =>{
    closeModel()
    fetchContacts()
  }

  return (
    <>
      <ContactList contacts={contacts} updateContact = {openEditModal} updateCallback={onUpdate}/>
      <button onClick={openCreateModal}>Add Contact</button>
      {
        isModalOpen && <div className="modal">
          <div className = "modal-content">
            <span className="close" onClick={closeModel}>&times;</span>
            <ContactForm existingContact={currentContact} updateCallback={onUpdate} />
          </div>
        </div>
      }
    </>
  );
}

export default App;
