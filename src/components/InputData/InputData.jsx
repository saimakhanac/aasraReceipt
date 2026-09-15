import { toPng } from "html-to-image";
import { useRef } from "react";
import { getNextReceiptNumber } from "../../utils/receiptService";

const InputData = ({ receiptData, setReceiptData }) => {
  // Prevent double-click / multiple download calls
  const isDownloading = useRef(false);

  const handleDownload = async () => {
    // Prevent multiple clicks while generating the receipt
    if (isDownloading.current) {
      return;
    }

    // Basic validation for required fields
    if (
      !receiptData.name ||
      !receiptData.amount ||
      !receiptData.paymentMode ||
      !receiptData.date
    ) {
      alert(
        "Please fill in all required fields (Name, Amount, Date, Payment Mode) before downloading!"
      );
      return;
    }

    isDownloading.current = true;

    try {
      /*
       * IMPORTANT:
       * Generate the receipt number ONLY when the user
       * actually clicks Download.
       *
       * Opening the page, refreshing, or opening another tab
       * will NOT consume a receipt number.
       */
      const receiptNo = await getNextReceiptNumber();

      /*
       * Update the receipt with the newly generated number.
       */
      setReceiptData((prev) => ({
        ...prev,
        receiptNo,
      }));

      /*
       * Wait for React to render the new receipt number
       * before taking the screenshot.
       */
      await new Promise((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(resolve);
        });
      });

      const receiptElement = document.getElementById("full-receipt");

      if (!receiptElement) {
        throw new Error("Receipt element not found");
      }

      /*
       * Generate the receipt image.
       */
      const dataUrl = await toPng(receiptElement, {
        backgroundColor: "#ffffff",
        cacheBust: true,
      });

      /*
       * Download the receipt.
       */
      const link = document.createElement("a");

      link.href = dataUrl;
      link.download = `${
        receiptData.name || "Donor"
      }_AasraDonation_receipt.png`;

      link.click();

      /*
       * Reset the form AFTER successful receipt generation/download.
       */
      setReceiptData({
        receiptNo: "",
        date: new Date().toISOString().split("T")[0],
        name: "",
        amount: "",
        paymentMode: "UPI",
        mobile: "",
        emailId: "",
      });
    } catch (error) {
      console.error("Error generating receipt:", error);

      alert(
        "Something went wrong while generating the receipt. Please try again."
      );
    } finally {
      /*
       * Allow the next receipt/download attempt.
       */
      isDownloading.current = false;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setReceiptData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div>
      <div className="my-2">
        <label className="mx-4" htmlFor="date">
          Date
        </label>

        <input
          id="date"
          className="border p-2"
          name="date"
          value={receiptData.date}
          placeholder="Date"
          type="date"
          onChange={handleChange}
        />
      </div>

      <div className="my-2">
        <label className="mx-4" htmlFor="name">
          Name
        </label>

        <input
          id="name"
          className="border p-2"
          name="name"
          value={receiptData.name}
          placeholder="Name"
          type="text"
          onChange={handleChange}
        />
      </div>

      <div className="my-2">
        <label className="mx-4" htmlFor="amount">
          Amount
        </label>

        <input
          id="amount"
          className="border p-2"
          name="amount"
          value={receiptData.amount}
          placeholder="Amount"
          type="number"
          onChange={handleChange}
        />
      </div>

      {/* Payment mode as select option */}
      <div className="my-2">
        <label className="mx-4" htmlFor="paymentMode">
          Payment Mode
        </label>

        <select
          id="paymentMode"
          className="border p-2"
          name="paymentMode"
          value={receiptData.paymentMode}
          onChange={handleChange}
        >
          <option value="">Select Payment Mode</option>
          <option value="Cash">Cash</option>
          <option value="UPI">UPI</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Debit Card">Debit Card</option>
          <option value="Net Banking">Net Banking</option>
        </select>
      </div>

      <div className="my-2">
        <label className="mx-4" htmlFor="mobile">
          Mobile
        </label>

        <input
          id="mobile"
          className="border p-2"
          name="mobile"
          value={receiptData.mobile}
          placeholder="Mobile No"
          type="text"
          onChange={handleChange}
        />
      </div>

      <div className="my-2">
        <label className="mx-4" htmlFor="emailId">
          Email Id
        </label>

        <input
          id="emailId"
          className="border p-2"
          name="emailId"
          value={receiptData.emailId}
          placeholder="Email Id"
          type="text"
          onChange={handleChange}
        />
      </div>

      {/* button */}
      <button
        type="button"
        className="py-3 px-5 mx-5 my-3 text-white uppercase bg-blue-900 rounded-md"
        onClick={handleDownload}
      >
        Download!
      </button>
    </div>
  );
};

export default InputData;