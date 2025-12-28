import { memo, useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import UserProfile from "./UserProfile.jsx";

const UserList = () => {
  const { users } = useContext(AppContext);

  return (
    <ul className="user-list">
      {users.map((user) => (
        <UserProfile key={user.id} user={user} />
      ))}
    </ul>
  );
};
export default memo(UserList);
