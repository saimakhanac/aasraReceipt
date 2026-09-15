import { db } from "../firebase";
import { doc, runTransaction } from "firebase/firestore";

export const getNextReceiptNumber = async () => {
  const counterRef = doc(db, "settings", "counters");

  try {
    const newReceiptNumber = await runTransaction(db, async (transaction) => {
      const counterDoc = await transaction.get(counterRef);

      let nextNum = 1001;

      if (counterDoc.exists()) {
        const currentNum = counterDoc.data().lastReceiptNumber || 1000;

        nextNum = currentNum + 1;
      }

      transaction.set(
        counterRef,
        {
          lastReceiptNumber: nextNum,
        },
        {
          merge: true,
        },
      );

      return nextNum;
    });

    return `AT-${newReceiptNumber}`;
  } catch (error) {
    console.error("Failed to generate sequential receipt number:", error);

    throw error;
  }
};
