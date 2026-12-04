import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getUser } from "../../api/users";
import { deleteToken } from "../../api/tokenStorage";
import type { BlockType } from "../../types/blockType";

const NAV_ITEMS: { type: BlockType; label: string }[] = [
  { type: "tasks", label: "Tasks" },
  { type: "books", label: "Books" },
  { type: "finance", label: "Finance" },
  { type: "history", label: "History" },
  { type: "statistics", label: "Statistics" },
];

const navLinkClass = (isActive: boolean) =>
  `cursor-pointer transition-colors hover:text-second-accent ${
    isActive ? "text-second-accent" : ""
  }`;

function Sidebar() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const activeType = new URLSearchParams(location.search).get("type") ?? "tasks";

  useEffect(() => {
    getUser()
      .then((user) => setUsername(user.username))
      .catch((error) => console.error(error));
  }, []);

  const handleLogout = () => {
    deleteToken();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sticky top-0 flex h-screen w-full flex-col bg-sidebar p-7 text-white">
      <h1 className="pb-10 font-bold text-[3rem]">Pocket</h1>

      <nav aria-label="Sections">
        <ul className="flex flex-col text-[2rem]">
          {NAV_ITEMS.map(({ type, label }) => {
            const isActive = activeType === type;

            return (
              <li key={type}>
                <Link
                  to={`/pocket?type=${type}`}
                  className={navLinkClass(isActive)}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto flex items-center justify-between text-[1.6rem]">
        <div className="flex min-w-0 items-center gap-4">
          <svg
            aria-hidden="true"
            focusable="false"
            className="size-10 shrink-0 rounded-full bg-dark"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" />
          </svg>
          <span className="truncate">{username}</span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Log out of account"
          title="Log out"
          className="shrink-0 cursor-pointer rounded-md transition-colors hover:text-second-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-second-accent"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            className="size-8"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
