import { useState } from "react";
import logo from "../../assets/images/Frame 298.png";
import logo1 from "../../assets/images/Frame 295.png";
import logo2 from "../../assets/images/Frame 296.png";
import logo3 from "../../assets/images/Frame 297.png";
import logo4 from "../../assets/images/Frame 299.png";
import logo5 from "../../assets/images/Frame 300.png";
import logo6 from "../../assets/images/Frame 301.png";
import logo7 from "../../assets/images/Frame 302.png";
import logo8 from "../../assets/images/Frame 303.png";
import logo9 from "../../assets/images/Frame 304.png";
import logo10 from "../../assets/images/Frame 305.png";
import logo11 from "../../assets/images/Frame 306.png";

export default function Crud() {
  const [students, setStudents] = useState([
    {
      id: 1,
      avatar: logo,
      name: "High-Back Bench",
      price: "$9,99",
      status: false,
    },
    {
      id: 2,
      avatar: logo1,
      name: "Albany Table",
      price: "$79,99",
      status: true,
    },
    {
      id: 3,
      avatar: logo2,
      name: "Accent Chair",
      price: "$25,99",
      status: false,
    },
    {
      id: 4,
      avatar: logo3,
      name: "Wooden Table",
      price: "$45,99",
      status: false,
    },
    {
      id: 5,
      avatar: logo4,
      name: "Dining Table",
      price: "$6,99",
      status: false,
    },
    { id: 6, avatar: logo5, name: "Sofa Set", price: "$69,99", status: false },
    {
      id: 7,
      avatar: logo6,
      name: "Modern Bookshelf",
      price: "$8,99",
      status: false,
    },
    {
      id: 8,
      avatar: logo7,
      name: "Emperor Bed",
      price: "$21,99",
      status: false,
    },
    {
      id: 9,
      avatar: logo8,
      name: "Utopia Sofa",
      price: "$39,95",
      status: false,
    },
    {
      id: 10,
      avatar: logo9,
      name: "Entertainment Center",
      price: "$29,98",
      status: false,
    },
    {
      id: 11,
      avatar: logo10,
      name: "Albany Sectional",
      price: "$10,99",
      status: false,
    },
    {
      id: 12,
      avatar: logo11,
      name: "Leather Sofa",
      price: "$9,99",
      status: false,
    },
  ]);

  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [price, setPrice] = useState("");

  // delete
  const deleteUser = (id) => {
    setStudents(students.filter((el) => el.id !== id));
  };

  // edit
  const handleEdit = (user) => {
    setEditUser(user);
    setName(user.name);
    setAvatar(user.avatar);
    setPrice(user.price);
    setOpen(true);
  };

  // add
  const addUser = () => {
    let user = {
      id: Date.now(),
      name,
      avatar,
      price,
      status: false,
    };

    setStudents([...students, user]);

    setName("");
    setAvatar("");
    setPrice("");
    setOpen(false);
  };

  // update
  const updateUser = () => {
    setStudents(
      students.map((el) =>
        el.id === editUser.id ? { ...el, name, avatar, price } : el,
      ),
    );

    setEditUser(null);
    setName("");
    setAvatar("");
    setPrice("");
    setOpen(false);
  };

  // cancel
  const handleCancel = () => {
    setEditUser(null);
    setName("");
    setAvatar("");
    setPrice("");
    setOpen(false);
  };

  return (
    <div className="bg-[#E9DBDB]">
      {open && (
        <dialog className="w-96 mx-auto shadow-xl border p-4 rounded-xl flex flex-col gap-3">
          <input
            className="border p-2 rounded-lg"
            type="text"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="Image..."
          />

          <input
            className="border p-2 rounded-lg"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name..."
          />

          <input
            className="border p-2 rounded-lg"
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price..."
          />

          <button
            className="bg-blue-600 p-2 rounded-lg text-white"
            onClick={editUser ? updateUser : addUser}
          >
            {editUser ? "Update" : "Save"}
          </button>

          <button
            className="bg-blue-600 p-2 rounded-lg text-white"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </dialog>
      )}

      <button
        className="p-3 bg-blue-400 hover:bg-blue-700 transition text-white w-35 m-3 rounded-lg"
        onClick={() => setOpen(true)}
      >
        Add+
      </button>

      <div className="flex flex-wrap items-center justify-center">
        {students.map((student) => (
          <div key={student.id} className="p-10 text-center space-y-5">
            <img src={student.avatar} />

            <h1 className="text-xl text-[#00000071] font-bold">
              {student.name}
            </h1>

            <p className="font-bold">{student.price}</p>

            <div className="flex items-center justify-center gap-3">
              <button
                className="bg-red-400 hover:bg-red-600 transition w-30 p-1 text-white rounded-lg"
                onClick={() => deleteUser(student.id)}
              >
                Delete
              </button>

              <button
                className="bg-blue-400 hover:bg-blue-600 transition w-30 p-1 text-white rounded-lg"
                onClick={() => handleEdit(student)}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}