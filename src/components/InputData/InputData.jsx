import { toPng } from "html-to-image";

const InputData = ({ receiptData, setReceiptData }) => {
  const handleDownload = async () => {
    const receiptElement = document.getElementById("full-receipt");
    if (!receiptElement) return;

    try {
      const dataUrl = await toPng(receiptElement, {
        backgroundColor: "#ffffff",
        cacheBust: true,
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download =
        `${receiptData.name}AasraDonation_receipt.png` || "receipt.png";
      link.click();
    } catch (error) {
      console.error("Error capturing screenshot:", error);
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
      <div className="my-2 flex">
        <label className="mx-4" htmlFor="receiptNo">
          Receipt No.
        </label>
        <input
          id="receiptNo"
          className="border p-2"
          name="receiptNo"
          value={receiptData.receiptNo}
          placeholder="Receipt No"
          type="text"
          onChange={handleChange}
        />
      </div>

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
