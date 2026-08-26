import React, { useState } from "react";
import InputData from "../components/inputData/inputData";
import Receipt from "../components/Receipt/Receipt";

const ReceiptPage = () => {
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0]; // Returns YYYY-MM-DD format
  };
  const [receiptData, setReceiptData] = useState({
    receiptNo: "",
    date: getTodayDate(),
    name: "",
    amount: "",
    paymentMode: "",
    mobile: "",
    emailId: "",
  });
  return (
    <div className="">
      <InputData receiptData={receiptData} setReceiptData={setReceiptData} />
      <Receipt receiptData={receiptData}/>
    </div>
  );
};

export default ReceiptPage;
