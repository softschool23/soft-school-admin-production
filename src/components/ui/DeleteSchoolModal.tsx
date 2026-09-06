"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Trash2 } from "lucide-react";
import { cn } from "@/src/lib/utils";
import Button from "@/src/components/forms/button";

interface DeleteSchoolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  schoolName: string;
  isLoading?: boolean;
}

const DeleteSchoolModal = ({
  isOpen,
  onClose,
  onConfirm,
  schoolName,
  isLoading = false,
}: DeleteSchoolModalProps) => {
  const [inputValue, setInputValue] = useState("");

  const isMatch = inputValue.trim() === schoolName.trim();

  const handleClose = () => {
    setInputValue("");
    onClose();
  };

  const handleConfirm = () => {
    if (!isMatch) return;
    onConfirm();
    setInputValue("");
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className={cn(
            "fixed left-[50%] top-[50%] z-50 translate-x-[-50%] translate-y-[-50%]",
            "w-full mx-4 max-w-md",
            "bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
            "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
            "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]"
          )}
        >
          <div className="p-6">
            <div className="flex items-start gap-4">
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
                <Trash2 className="h-6 w-6 text-red-600 dark:text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <Dialog.Title className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Delete school
                </Dialog.Title>
                <Dialog.Description className="text-sm text-gray-600 dark:text-gray-400">
                  This action is permanent and cannot be undone. All data associated with{" "}
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{schoolName}</span>{" "}
                  will be permanently removed.
                </Dialog.Description>
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Type <span className="font-bold text-gray-900 dark:text-gray-100">{schoolName}</span> to confirm
              </label>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onPaste={(e) => e.preventDefault()}
                placeholder={schoolName}
                autoComplete="off"
                className={cn(
                  "w-full px-3 py-2 rounded-lg text-sm border transition-colors",
                  "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",
                  "placeholder:text-gray-400 dark:placeholder:text-gray-500",
                  "focus:outline-none focus:ring-2 focus:ring-offset-1 dark:focus:ring-offset-gray-800",
                  isMatch
                    ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                    : "border-gray-300 dark:border-gray-600 focus:border-primary-500 focus:ring-primary-500/20"
                )}
              />
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={handleConfirm}
                loading={isLoading}
                disabled={!isMatch || isLoading}
                className="w-full sm:w-auto"
              >
                Delete school
              </Button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default DeleteSchoolModal;
