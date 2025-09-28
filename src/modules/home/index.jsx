import React, { useState } from "react";
import { Card, Button, Modal } from "antd";
import { FaUser, FaEnvelope, FaPhone, FaInfoCircle } from "react-icons/fa";
import { useUsers } from "./hooks";
import UserCardSkeleton from "../../components/UserScliton";

const Home = () => {
  const { data, isLoading, error } = useUsers();
  const [selectedUser, setSelectedUser] = useState(null);

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        Xatolik yuz berdi
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1320px] mx-auto p-6">
      
      <h1 className="text-2xl font-bold mb-6 text-center">
        Userlar Ma'lumotlari
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <UserCardSkeleton count={10} />
        ) : (
          data.map((user) => (
            <Card
              key={user.id}
              className="w-full max-w-sm mx-auto rounded-xl shadow-md hover:shadow-lg transition duration-300"
            >
              <div className="flex items-center bg-gray-100 h-20 rounded-t-xl px-4 gap-3">
                <FaUser size={36} className="text-gray-500" />
                <div>
                  <h3 className="text-base font-semibold">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.username}</p>
                </div>
              </div>

              <div className="mt-3 space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <FaEnvelope className="text-gray-500" /> {user.email}
                </p>
                <p className="flex items-center gap-2">
                  <FaPhone className="text-gray-500" /> {user.phone}
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <Button
                  icon={<FaInfoCircle />}
                  onClick={() => setSelectedUser(user)}
                >
                  To'liq ma'lumot
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Modal */}
      <Modal
        title={
          <div className="flex items-center gap-3">
            <FaUser size={36} className="text-gray-500" />
            <span className="text-xl font-bold">{selectedUser?.name}</span>
          </div>
        }
        open={!!selectedUser}
        onCancel={() => setSelectedUser(null)}
        footer={[
          <Button key="close" type="primary" onClick={() => setSelectedUser(null)}>
            Yopish
          </Button>,
        ]}
        className="rounded-xl"
      >
        {selectedUser && (
          <div className="space-y-4 text-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <FaUser className="text-gray-500" />
                <span><b>Ism:</b> {selectedUser.username}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <FaEnvelope className="text-gray-500" />
                <span><b>Email:</b> {selectedUser.email}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <FaPhone className="text-gray-500" />
                <span><b>Telefon:</b> {selectedUser.phone}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <FaInfoCircle className="text-gray-500" />
                <span><b>Websayt:</b> {selectedUser.website}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <FaInfoCircle className="text-gray-500" />
                <span><b>Kompaniya:</b> {selectedUser.company.name}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap md:col-span-2">
                <FaInfoCircle className="text-gray-500" />
                <span>
                  <b>Manzil:</b> {selectedUser.address.street},{" "}
                  {selectedUser.address.city}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Home;
