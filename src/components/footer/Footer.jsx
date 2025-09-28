import React from "react";
import logo from "../../assets/banner-main.png";
const Footer = () => {
  return (
    <div className="bg-[#06091a] text-white pt-48 mt-64 relative">

        <form className="bg-gradient-to-bl from-[#d1f0f9] to-[#f9d296] rounded-2xl text-center mb-20 border-1 border-gray-600 p-15 w-2/3  absolute left-1/2 -translate-x-1/2 -top-25  bg-white text-black">
          <h6 className="text-2xl font-bold mb-2">Subscribe to our Newsletter</h6>
          <h6 className="mb-1">Get the latest updates and news right in your inbox!</h6>
          <fieldset className="flex flex-col gap-2">
            <div className="">
              <input
                type="text"
                placeholder="Enter your email address"
                className="input input-bordered rounded-xl"
              />
              <button className="btn rounded-xl  ml-5">Subscribe</button>
            </div>
          </fieldset>
        </form>
      

      <div className="w-max  mx-auto mb-10">
        <img className="" src={logo} alt="" />
      </div>

      <footer className="footer sm:footer-horizontal  justify-evenly pb-10">
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
        <form>
          <h6 className="footer-title">Newsletter</h6>
          <fieldset className="flex flex-col gap-2">
            <label>Enter your email address</label>
            <div className="join">
              <input
                type="text"
                placeholder="username@site.com"
                className="input input-bordered join-item"
              />
              <button className="btn btn-primary join-item">Subscribe</button>
            </div>
          </fieldset>
        </form>
      </footer>
    </div>
  );
};

export default Footer;
