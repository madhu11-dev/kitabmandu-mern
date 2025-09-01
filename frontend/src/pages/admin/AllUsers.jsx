import moment from "moment";
import { useEffect, useState } from "react";

import { toast } from "react-toastify";

import { allUsersApi } from "../../apis/Api";

const AllUsers = () => {
  const [allUser, setAllUsers] = useState([]);

  const fetchAllUsers = async () => {
    try {
      const res = await allUsersApi();
      if (res.data.success) {
        setAllUsers(res.data.data);
      } else {
        toast.error(res.data.message || "Failed to fetch users");
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-purple-300 text-black">
            <th className="border border-gray-300 px-4 py-2">S.N.</th>
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Email</th>
            <th className="border border-gray-300 px-4 py-2">Role</th>
            <th className="border border-gray-300 px-4 py-2">Created Date</th>
          </tr>
        </thead>
        <tbody>
          {allUser.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center p-4 text-gray-500">
                No users found.
              </td>
            </tr>
          ) : (
            allUser.map((user, index) => (
              <tr
                key={user._id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="border border-gray-300 px-4 py-2 text-center">
                  {index + 1}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.firstName} {user.lastName}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.email}
                </td>
                <td className="border border-gray-300 px-4 py-2 capitalize">
                  {user.isAdmin ? "admin" : "user"}
                </td>
                <td className="border border-gray-300 px-4 py-2">
                  {user.createdAt ? moment(user.createdAt).format("LL") : "N/A"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllUsers;
