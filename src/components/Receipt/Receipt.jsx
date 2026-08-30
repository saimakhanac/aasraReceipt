import React from "react";
import logo from "../../assets/logo.png";

const Receipt = ({ receiptData }) => {
  const { receiptNo, date, name, amount, paymentMode, mobile, emailId } =
    receiptData;
  const displayFormattedDate = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="max-w-4xl mx-auto p-2 md:p-6">
      <div id="full-receipt">
        <div className="border border-gray-300 rounded-lg shadow-sm bg-white p-4 md:p-6">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-gray-200 text-center md:text-left">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                src={logo}
                alt="Aasra Foundation Logo"
                className="w-60 md:w-90 h-auto object-contain mx-auto"
              />
            </div>

            {/* Foundation Info */}
            <div className="flex flex-col items-center md:items-start">
              <div className="text-2xl md:text-4xl font-extrabold text-blue-900 tracking-tight">
                Aasra Foundation
              </div>
              <div className="text-sm md:text-base font-semibold text-emerald-700 mt-1">
                Building Brighter Futures, Creating Hope
              </div>
              <div className="text-xs md:text-sm text-slate-600 mt-1 font-medium">
                aasraapnokatrust@gmail.com |{" "}
                <span className="text-slate-700">Registration No. 0479967</span>
              </div>
              <div className="text-xs md:text-sm text-slate-500">
                Reg. Office: Mumbai, Maharashtra
              </div>

              {/* Highlights Lists */}
              <div className="flex flex-col sm:flex-row gap-4 md:gap-8 mt-3 text-xs md:text-sm text-slate-700 font-medium">
                <ul className="list-disc list-inside space-y-0.5 marker:text-blue-600">
                  <li>Supporting Orphans</li>
                  <li>Caring for Seniors</li>
                </ul>
                <ul className="list-disc list-inside space-y-0.5 marker:text-blue-600">
                  <li>Providing Empowerment</li>
                  <li>Championing Healthcare</li>
                </ul>
              </div>
            </div>
          </div>
          {/* Header End */}

          {/* Receipt Body Start */}
          <div className="mx-0 md:mx-4 border border-gray-300 rounded mt-6">
            {/* Receipt Heading */}
            <div className="uppercase flex justify-center bg-gray-100 py-2 my-3 font-semibold tracking-wide text-sm md:text-base mx-2 md:mx-4 text-slate-700">
              Official Donation Receipt
            </div>

            <div className="p-2 md:p-4">
              {/* 1st Row: Receipt No & Date */}
              <div className="grid grid-cols-12 mx-1 md:mx-4 my-3 items-center gap-y-2">
                <div className="col-span-4 md:col-span-2 text-xs md:text-sm font-medium text-gray-600">
                  Receipt No:
                </div>
                <div className="col-span-8 md:col-span-4 border-b border-gray-400 pb-1 text-xs md:text-sm font-semibold">
                  {receiptData.receiptNo}
                </div>

                <div className="hidden md:block md:col-span-2"></div>

                <div className="col-span-4 md:col-span-1 text-xs md:text-sm font-medium text-gray-600">
                  Date:
                </div>
                <div className="col-span-8 md:col-span-3 border-b border-gray-400 pb-1 text-xs md:text-sm">
                  {displayFormattedDate(receiptData.date)}
                </div>
              </div>

              {/* Received With Thanks From */}
              <div className="grid grid-cols-12 mx-1 md:mx-4 my-3 items-center gap-y-2">
                <div className="col-span-4 md:col-span-3 text-xs md:text-sm font-medium text-gray-600">
                  Received with thanks from:
                </div>
                <div className="col-span-8 md:col-span-9 border-b border-gray-400 pb-1 text-xs md:text-sm font-semibold">
                  {receiptData.name}
                </div>
              </div>

              {/* 2nd Row: Amount & Payment Mode */}
              <div className="grid grid-cols-12 mx-1 md:mx-4 my-4 items-center gap-2">
                <div className="col-span-4 md:col-span-2 text-xs md:text-sm font-medium text-gray-600">
                  Amount:
                </div>
                <div className="col-span-8 md:col-span-4 border-b border-gray-400 pb-1 text-xs md:text-sm font-bold text-slate-800">
                  ₹ {receiptData.amount}
                </div>

                <div className="hidden md:block md:col-span-1"></div>

                <div className="col-span-4 md:col-span-2 text-xs md:text-sm font-medium text-gray-600">
                  Payment Mode:
                </div>
                <div className="col-span-8 md:col-span-3 border-b border-gray-400 pb-1 text-xs md:text-sm font-medium">
                  {receiptData.paymentMode}
                </div>
              </div>

              {/* Footer message */}
              <div className="mt-8 pt-4 text-xs md:text-sm text-lime-600 font-medium border-gray-200 border-t text-center uppercase tracking-wide">
                Thank you for your generous contribution!
              </div>
            </div>
          </div>
          {/* Receipt End */}
        </div>
      </div>
    </div>
  );
};

export default Receipt;
