import { IoLocationSharp } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

export default function Footer() {
  return (
    <footer className="bg-[#1B1B1B] text-white flex justify-evenly py-16">
      <div className="flex flex-col space-y-4">
        <div>
          <h3 className="text-5xl">Let&#39;s Change</h3>
          <h3 className="text-4xl font-bold underline">The System!</h3>
        </div>

        <div>
          <button className="bg-white text-black font-bold border-2 border-black py-2 px-4 rounded shadow-2xl">
            Dream Button
          </button>
        </div>
        <p>@2024 TheMoronss. All right reserved.</p>
      </div>

      <div className="flex justify-between space-x-8">
        <div className="flex flex-col space-y-4">
          <p className="font-semibold text-lg">Support</p>
          <div className="flex flex-col space-y-4 font-light">
            <a href="#">FAQ&#39;s</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <p className="font-semibold text-lg">Company</p>
          <div className="flex flex-col space-y-4 font-light">
            <a href="#">About us</a>
            <a href="#">Blog</a>
            <a href="#">Services</a>
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <p className="font-semibold text-lg">Contact Info</p>
          <div className="space-y-4 font-light">
            <div className="flex space-x-2 items-center">
              <IoLocationSharp className="text-2xl" />
              <p>843, Apple LanePeoria</p>
            </div>
            <div className="flex space-x-2 items-center">
              <FaPhoneAlt className="text-2xl" />
              <p>+1-202-555-0153</p>
            </div>
            <div className="flex space-x-2 items-center">
              <IoIosMail className="text-2xl" />
              <p>tripnavigator@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
