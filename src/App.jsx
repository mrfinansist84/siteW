import Backdrop from "./components/Backdrop.jsx";
import Closing from "./components/Closing.jsx";
import Countdown from "./components/Countdown.jsx";
import DressCode from "./components/DressCode.jsx";
import Invite from "./components/Invite.jsx";
import Location from "./components/Location.jsx";
import Nav from "./components/Nav.jsx";
import RsvpForm from "./components/RsvpForm.jsx";
import Wishlist from "./components/Wishlist.jsx";
import useReveal from "./useReveal.js";

export default function App() {
  useReveal(".screen");

  return (
    <>
      <Backdrop />
      <div className="page">
        <Nav />
        <main>
          <Invite />
          <Location />
          <DressCode />
          <Wishlist />
          <Countdown />
          <RsvpForm />
          <Closing />
        </main>
      </div>
    </>
  );
}
