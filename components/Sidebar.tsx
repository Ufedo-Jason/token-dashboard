import { ConnectButton } from '@rainbow-me/rainbowkit';
export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white">
      <h1 className="text-2xl font-bold p-4">TokenDashboard</h1>
      <nav className="mt-10">
        <a className="block py-2.5 px-4 rounded hover:bg-blue-700">Overview</a>
        <a className="block py-2.5 px-4 rounded hover:bg-blue-700">Send</a>
        <a className="block py-2.5 px-4 rounded hover:bg-blue-700">Transaction</a>
        <a className="block py-2.5 px-4 rounded hover:bg-blue-700">Settings</a>
      </nav>
      <div className="absolute bottom-14 w-full p-4">
        <ConnectButton />
      </div>
    </div>
  );
}