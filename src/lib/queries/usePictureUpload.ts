"use client";

// Picture upload is not yet integrated with the platform API.
// This is a local stub that reads a file as a data URL for preview purposes.

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read the selected picture."));
    reader.readAsDataURL(file);
  });

interface PictureUploadOptions {
  productName: string;
  type: string;
}

export const usePictureUpload = (options: PictureUploadOptions) => {
  void options;

  const mutate = async (file: File): Promise<string> => readFileAsDataUrl(file);

  return {
    mutate,
    mutateAsync: mutate,
    isPending: false,
    isError: false,
    error: null,
  };
};
