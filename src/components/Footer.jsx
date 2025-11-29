import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";

export default function Footer() {
    return (
        <>
            {/* FOOTER MAIN */}
            <footer className="bg-[#f8f8f8] mt-12 pt-14 pb-6 border-t">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-10">

                    {/* LOGO + ADDRESS */}
                    <div className="col-span-1">
                        <img src="/logo.png" alt="Logo" className="h-12 mb-4" />

                        <p className="text-gray-600 text-sm">
                            69 Selous Ave, Harare, Zimbabwe <br />
                            Support (+263) 03 0000052 <br /><br />
                            info@demo.com
                        </p>
                    </div>

                    {/* HELP CENTER */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Help Center</h3>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li className="hover:text-orange-500 cursor-pointer">FAQ</li>
                            <li className="hover:text-orange-500 cursor-pointer">About E-Commerce</li>
                            <li className="hover:text-orange-500 cursor-pointer">Support Tickets</li>
                            <li className="hover:text-orange-500 cursor-pointer">Contact Us</li>
                        </ul>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li className="hover:text-orange-500 cursor-pointer">Become A Supplier</li>
                            <li className="hover:text-orange-500 cursor-pointer">Track Order</li>
                            <li className="hover:text-orange-500 cursor-pointer">Services & Membership</li>
                            <li className="hover:text-orange-500 cursor-pointer">Help & Community</li>
                        </ul>
                    </div>

                    {/* BUY ON E-COMMERCE */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Buy On E-Commerce</h3>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li className="hover:text-orange-500 cursor-pointer">Terms & Conditions</li>
                            <li className="hover:text-orange-500 cursor-pointer">Privacy & Rules</li>
                        </ul>
                    </div>

                    {/* DOWNLOAD APP */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4">Download App</h3>
                        <div className="flex flex-row md:flex-col gap-3 items-center md:items-start">
                            <img
                                src="/playstore.png"
                                alt="Playstore"
                                className="w-40 h-auto cursor-pointer"
                            />
                            <img
                                src="/appstore.png"
                                alt="Appstore"
                                className="w-40 h-auto cursor-pointer"
                            />
                        </div>
                    </div>
                </div>

                {/* BOTTOM BAR */}
                <div className="max-w-7xl mx-auto px-4 mt-12 border-t pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">

                    <p>©2021 E-Commerce All Rights Reserved</p>

                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <span>Stay Connected :</span>

                        <FaFacebookF className="cursor-pointer hover:text-orange-500" />
                        <FaTwitter className="cursor-pointer hover:text-orange-500" />
                        <FaInstagram className="cursor-pointer hover:text-orange-500" />
                        <FaPinterestP className="cursor-pointer hover:text-orange-500" />
                    </div>

                </div>
            </footer>
        </>
    );
}
