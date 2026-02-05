import React from "react";
// import testData from "./API/API/TestData";
import GuestTable from "../Guest/GuestTable";
import GuestDetails from "../Guest/GuestDetails";
const guestAPI = 'https://fsa-crud-2aa9294fe819.herokuapp.com/api/2511-FTB-CT-WEB-PT-JORGE-MIRANDA/guests';


async function fetchGuests() {
  const response = await fetch(guestAPI);
  const result = await response.json();
  console.log(result);
  
  return result.data;
}


async function fetchGuestByID(id) {

  const response = await fetch(`${guestAPI}/${id}`);
  const result = await response.json();
  return result.data;
}


export default function App() {
  const [guests, setGuests] = React.useState([]);
  const [selectedGuestId, setSelectedGuestId] = React.useState(null);
  const [selectedGuest, setSelectedGuest] = React.useState(null);


  React.useEffect(()=> {
    async function loadGuests(){
      const data = await fetchGuests();
      setGuests(data);
    }

    loadGuests();
  }, [])

  React.useEffect(() => {
    if(!selectedGuestId) return;

    async function loadGuestDetails() {
      const data = await fetchGuestByID(selectedGuestId);
      setSelectedGuest(data);
    }

    loadGuestDetails();
  }, [selectedGuestId]);

  function handleSelect(id) {
    setSelectedGuestId(id);
  }
 
  function handleBack(){
    setSelectedGuestId(null);
    setSelectedGuest(null);
  }

  return(
    <>
     <GuestTable guests={guests} onSelect={handleSelect} />
     <GuestDetails guest={selectedGuest} back={handleBack} />
     
      
    </>
  ) 
}
