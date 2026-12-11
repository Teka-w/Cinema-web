"use client"
import { useState } from "react";
import { useZxing } from "react-zxing";

export const BarcodeScanner = () => {
  const [result, setResult] = useState("");
  const { ref } = useZxing({
    onDecodeResult(result) {
      setResult(result.rawValue);
    },
  });

  return (
    <>
      <video ref={ref} muted playsInline />
      <p>
        <span>Last result: </span>
        <span>{result}</span>
      </p>
    </>
  );
};
