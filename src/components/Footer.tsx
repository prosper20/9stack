import Link from "next/link";
import { FaInstagram, FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";

// components/Footer.tsx
export const Footer = () => {
  return (
    <footer className="text-white">
      <div className="mx-auto text-center !px-[5%] bg-[#111111]">
        <div className="w-full h-[1px] lg:bg-gray-600 !mb-[40px]" />
        <div className="flex w-full justify-between !pb-14">
          <div className="flex w-full items-center flex-col-reverse !gap-9 md:gap-0 lg:flex-row justify-between">
            <div className="lg:flex hidden justify-between items-center gap-6">
              <Link href="/" className="z-50 inline-flex items-baseline gap-[2px]">
                <img
                  src={"/logo-white.svg"}
                  alt="9Stack Logo"
                  className="h-8 w-auto"
                />
                <span className="inline-block bg-blue-500 rounded-full w-[6px] h-[6px]"></span>
              </Link>
            </div>
            <div className="text-[15px] md:text-[18px] flex items-center justify-between gap-4">
              <p>
                &copy; 9stack Agency |{" "}
                <Link className="lg:hidden" href={"/privacy-policy"}>
                  Privacy Policy
                </Link>
              </p>
              {/* <p className="hidden lg:flex">Imprint</p> */}
              <p className="hidden text-[15px] md:text-[18px] lg:flex">
                <Link href={"/privacy-policy"}>Privacy Policy</Link>
              </p>
            </div>
            <div className="lg:hidden flex text-[22px] items-center justify-between gap-4">
              {/* <p className="text-[15px] md:text-[18px]"><Link href={""}>Privacy Policy</Link></p> */}
            </div>
            <div className="flex justify-between gap-4">
              <FaInstagram
                size={45}
                className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"
              />
              <FaLinkedin
                size={45}
                className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"
              />
              <Link href="https://facebook.com/9stackco" target="_blank">
                <FaFacebook
                  size={45}
                  className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"
                />
              </Link>
              <FaTwitter
                size={45}
                className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"
              />
            </div>
            {/* <p className="text-[15px] sm:text-[18px] lg:hidden">
              The Bottom is too crowded, so aim for the sky.
            </p> */}
          </div>
        </div>
        {/* <p>&copy; {new Date().getFullYear()} 9stack. All rights reserved.</p> */}
      </div>
    </footer>
  );
};
