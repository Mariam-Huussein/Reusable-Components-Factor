import { useState } from "react";
import ButtonPlayground from "./playgrounds/ButtonPlayground";
import InputPlayground from "./playgrounds/InputPlayground";
import CardPlayground from "./playgrounds/CardPlayground";
import ModalPlayground from "./playgrounds/ModalPlayground";

const PlaygroundDashboard = () => {


  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        <ButtonPlayground/>
        <InputPlayground/>
        <CardPlayground/>
        <ModalPlayground/>
      </main>
    </div>
  );
};

export default PlaygroundDashboard;
