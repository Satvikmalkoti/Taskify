import {
  LINK_CLASSES,
  menuItems,
  PRODUCTIVITY_CARD,
  SIDEBAR_CLASSES,
} from "../assets/dummy";
import { Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ user, tasks }) => {
  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter((t) => t.completed).length || 0;
  const productivity =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const username = user?.name || "User";
  const initial = username.charAt(0).toUpperCase();

  const renderMenuItems = () => (
    <ul className="space-y-2">
      {menuItems.map(({ text, path, icon }) => (
        <li key={text}>
          <NavLink
            to={path}
            className={({ isActive }) =>
              [
                LINK_CLASSES.base,
                isActive ? LINK_CLASSES.active : LINK_CLASSES.inactive,
                "lg:justify-start",
              ].join(" ")
            }
          >
            <span className={LINK_CLASSES.icon}>{icon}</span>
            <span className={`hidden lg:block ${LINK_CLASSES.text}`}>
              {text}
            </span>
          </NavLink>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={SIDEBAR_CLASSES.desktop}>
        <div className="p-5 border-b border-one/20 lg:block hidden">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full bg-one
             flex items-center justify-center text-basedark font-bold shadow-sm"
            >
              {initial}
            </div>

            <div>
              <h2 className="text-lg font-bold text-maintxt">
                Hey, {username}
              </h2>
              <p className="text-sm text-one font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Let's crush some tasks!
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-6 flex-1">
          <div className={PRODUCTIVITY_CARD.container}>
            <div className={PRODUCTIVITY_CARD.header}>
              <h3 className={PRODUCTIVITY_CARD.label}>PRODUCTIVITY</h3>
              <span className={PRODUCTIVITY_CARD.badge}>{productivity}%</span>
            </div>
            <div className={PRODUCTIVITY_CARD.barBg}>
              <div
                className={PRODUCTIVITY_CARD.barFg}
                style={{ width: `${productivity}%` }}
              />
            </div>
          </div>

          {renderMenuItems()}
        </div>
      </div>

      <div className={`${SIDEBAR_CLASSES.mobileButton} flex`}>
        {menuItems.map(({ text, path, icon }) => (
          <NavLink
            key={text}
            to={path}
            className={({ isActive }) =>
              `flex items-start gap-1 px-2 py-2 rounded-2xl text-sm sm:text-base font-medium transition-all
                ${
                  isActive
                    ? "bg-one text-basedark font-medium shadow-sm"
                    : "hover:bg-one/15 text-maintxt/60 hover:text-maintxt"
                }`
            }
          >
            <span className="w-3 h-3 mr-2">{icon}</span>
            <span className="inline sm:hidden items-start">
              {text.split(" ")[0]}
            </span>
            <span className="sm:inline hidden items-start">{text}</span>
          </NavLink>
        ))}
      </div>
    </>
  );
};

export default Sidebar;
