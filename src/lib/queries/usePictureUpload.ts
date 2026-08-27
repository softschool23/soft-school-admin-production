"use client";

import { useMutation } from "@tanstack/react-query";

interface PictureUploadOptions {
  productName: string;
  type: string;
}

const readFileAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read the selected picture."));
    reader.readAsDataURL(file);
  });

export const usePictureUpload = (options: PictureUploadOptions) => {
  void options;
  return useMutation<string, Error, File>({
    mutationFn: readFileAsDataUrl,
  });
};
