import Navi from "./components/Navi/Navi";
import Advertisement from "./components/Advertisement/Advertisement";
import InfoItem from "./components/InfoItem/InfoItem";
import Footer from "./components/Footer/Footer";

import trainingIcon from "./Images/training_tennis_icon.png";
import communityIcon from "./Images/community_icon.png";
import tournamentsIcon from "./Images/tournaments_trophy_icon.png";

import "./App.css";

const infos = [
  {
    id: 1,
    icon: trainingIcon,
    title: "Training",
    description: "Improve your technique with professional coaches.",
  },
  {
    id: 2,
    icon: communityIcon,
    title: "Community",
    description: "Meet other tennis lovers and play together.",
  },
  {
    id: 3,
    icon: tournamentsIcon,
    title: "Tournaments",
    description: "Join club tournaments and challenge yourself.",
  },
];

export default function App() {
  return (
    <div className="app">
      <Navi />

      <Advertisement />

      <section className="info-container">
        {
        infos.map((info) => (
          <InfoItem key={info.id} info={info} />
        ))}
      </section>

      <Footer />
    </div>
  );
}
