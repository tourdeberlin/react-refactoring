import { useState } from "react";

// export default function TabView() {
//   const [isProfile, setIsProfile] = useState(true);
//   const [isMessages, setIsMessages] = useState(false);
//   const [isSettings, setIsSettings] = useState(false);

//   const handleClick = (tab) => {
//     setIsProfile(false);
//     setIsMessages(false);
//     setIsSettings(false);

//     if (tab === "profile") setIsProfile(true);
//     if (tab === "messages") setIsMessages(true);
//     if (tab === "settings") setIsSettings(true);
//   };

//   return (
//     <div>
//       <div>
//         <button onClick={() => handleClick("profile")}>Профиль</button>
//         <button onClick={() => handleClick("messages")}>Сообщения</button>
//         <button onClick={() => handleClick("settings")}>Настройки</button>
//       </div>

//       <div style={{ marginTop: "20px" }}>
//         {isProfile && <p>Это ваш профиль</p>}
//         {isMessages && <p>У вас 5 новых сообщений</p>}
//         {isSettings && <p>Настройки аккаунта</p>}
//       </div>
//     </div>
//   );
// }

export default function TabView() {
  const [tab, setTab] = useState("profile");

  return (
    <div>
      <div>
        <button onClick={() => setTab("profile")}>Профиль</button>
        <button onClick={() => setTab("messages")}>Сообщения</button>
        <button onClick={() => setTab("settings")}>Настройки</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {tab === "profile" && <p>Это ваш профиль</p>}
        {tab === "messages" && <p>У вас 5 новых сообщений</p>}
        {tab === "settings" && <p>Настройки аккаунта</p>}
      </div>
    </div>
  );
}
