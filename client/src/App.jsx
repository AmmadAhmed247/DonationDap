import axios from "axios";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const App = () => {
  const [message, setMessage] = useState("");
  const [wallet, setWalletAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // Connect MetaMask
  const connectMetamask = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask Not detected. Please install it!");
        return;
      }
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setWalletAddress(accounts[0]);
    } catch (error) {
      console.error("MetaMask connection failed:", error);
      alert("Failed to connect wallet");
    }
  };

  // Fetch donations
  const {
    data: donations,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["donations"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/getdonations");
      return res.data;
    },
  });

  // Handle donation
  const handleDonation = async () => {
    if (!wallet) {
      alert("Please connect MetaMask!");
      return;
    }
    if (!message || !amount) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/donate", {
        name: wallet,
        message,
        amount,
      });

      alert("Donation successful! TX: " + res.data.txHash);
      setAmount("");
      setMessage("");
      refetch(); // refresh donation list
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Donation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-900">
      {/* Navbar */}
      <div className="bg-zinc-800 flex items-center justify-between p-2 h-20 w-full">
        <span className="text-4xl text-white font-semibold">Vano</span>
        <button
          onClick={connectMetamask}
          className="text-3xl text-white font-semibold"
        >
          {wallet
            ? `${wallet.slice(0, 6)}..${wallet.slice(-6)}`
            : "Connect"}
        </button>
      </div>

      {/* Donation Form */}
      <div className="flex flex-1 items-center justify-center">
        <div className="rounded-2xl p-4 flex flex-col gap-4 bg-white h-80 w-80">
          <span className="text-2xl font-semibold p-2">Make a Donation</span>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="outline-none h-12 border px-2 rounded-md"
            type="text"
            placeholder="Enter Message"
          />
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="outline-none h-10 border px-2 rounded-md"
            type="number"
            placeholder="Enter Amount (ETH)"
          />
          <div className="flex items-center justify-center">
            <button
              onClick={handleDonation}
              disabled={loading}
              className="font-semibold bg-blue-500 rounded-2xl w-fit text-white p-4"
            >
              {loading ? "Processing..." : "Send Donation"}
            </button>
          </div>
        </div>
      </div>

      {/* Donation List */}
      <div className="bg-zinc-800 text-white p-4 rounded-2xl w-full">
        <h2 className="text-2xl mb-3 font-semibold">Recent Donations</h2>
        {isLoading ? (
          <p>Loading donations...</p>
        ) : donations?.length > 0 ? (
          donations.map((d, i) => (
            <div
              key={i}
              className="border-b border-zinc-600 py-2 flex flex-col"
            >
              <span>{d.name}</span>
              <span>{d.message}</span>
              <span>{d.amount} ETH</span>
            </div>
          ))
        ) : (
          <p>No donations yet.</p>
        )}
      </div>
    </div>
  );
};

export default App;
