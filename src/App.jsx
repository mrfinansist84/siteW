import Countdown from "./components/Countdown.jsx";
import DressCode from "./components/DressCode.jsx";
import Invite from "./components/Invite.jsx";
import Location from "./components/Location.jsx";
import Nav from "./components/Nav.jsx";
import RsvpForm from "./components/RsvpForm.jsx";
import Timing from "./components/Timing.jsx";
import Wishlist from "./components/Wishlist.jsx";
import useReveal from "./useReveal.js";

export default function App() {
  useReveal();

  return (
    <>
      <Nav />
      <main>
        <Invite />
        <Location />
        <Timing />
        <DressCode />
        <Wishlist />
        <Countdown />
        <RsvpForm />
      </main>
    </>
  );
}
