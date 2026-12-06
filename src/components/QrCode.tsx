"use client";

import { QRCodeSVG } from "qrcode.react";

type Props = { value: string; size?: number };

export default function QrCode({ value, size = 160 }: Props) {
  return <QRCodeSVG value={value} size={size} bgColor="#ffffff" fgColor="#07070d" level="M" />;
}
