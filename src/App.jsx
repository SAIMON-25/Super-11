import { Suspense, useState } from "react";
import "./App.css";
import Availableplayers from "./components/availableplayers/Availableplayers";
import Banner from "./components/banner/Banner";
import Navbar from "./components/navbar/Navbar";
import SelectedPlayers from "./components/selectedplayers/SelectedPlayers";
import Common from "./components/commonSection/Common";
import { ToastContainer, toast } from 'react-toastify';
import Footer from "./components/footer/Footer";


const playerPromise = fetch("/players.json").then((res) => res.json());

function App() {
  const [toggle, setToggle] = useState(true);
  const [balance, setBalance] = useState(6000000);
  const [purchased, setPurchased] = useState([]);


  // console.log(purchased);

  const handlePurchased = (player) => {
    setPurchased([...purchased, player]);
  };

  const handleSetBalance = (player_price) => {
    if (balance < player_price) {
      toast.warning("not enough money");
    } else {
      setBalance(balance - player_price);
    }
  };

  const handleAvail = () => {
    setToggle(true);
  };
  const handleSelect = () => {
    setToggle(false);
  };

  return (
    <>
      <Navbar balance={balance}></Navbar>
      <Banner></Banner>
      <Common
        handleAvail={handleAvail}
        handleSelect={handleSelect}
        toggle={toggle}
        purchased={purchased}
      ></Common>

      {toggle ? (
        <Suspense
          fallback={
            <h1 className="loading loading-spinner text-neutral max-w-7xl mx-auto"></h1>
          }
        >
          <Availableplayers
            playerPromise={playerPromise}
            balance={balance}
            handleSetBalance={handleSetBalance}
            handlePurchased={handlePurchased}
          ></Availableplayers>
        </Suspense>
      ) : (
        <SelectedPlayers purchased={purchased}></SelectedPlayers>
      )}


      <Footer></Footer>
          <ToastContainer />
    </>
  );
}

export default App;
