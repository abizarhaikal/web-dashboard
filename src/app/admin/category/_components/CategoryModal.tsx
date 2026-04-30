"use client";

import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/actions/category";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Modal,
  Spinner,
  Surface,
  TextField,
  toast,
} from "@heroui/react";
import { useEffect, useState } from "react";

interface PropTypes {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** If provided, the modal will be in "edit" mode. Otherwise it's "add" mode. */
  editData?: { id: string; name: string } | null;
  deleteData?: { id: string; name: string } | null;
}

export default function CategoryModal({
  isOpen,
  onOpenChange,
  editData,
  deleteData,
}: PropTypes) {
  const isEditMode = !!editData;
  const isDeleteMode = !!deleteData;

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [name, setName] = useState("");

  // Sync input value when modal opens / editData changes
  useEffect(() => {
    if (isOpen) {
      setName(editData?.name ?? "");
      setErrorMessage(null);
      setIsLoading(false);
    }
  }, [isOpen, editData, deleteData]);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setErrorMessage(null);

    const result = editData
      ? await updateCategory(formData, editData.id)
      : await createCategory(formData);

    if (result.error) {
      setErrorMessage(result.error);
      setIsLoading(false);
    } else {
      onOpenChange(false);
      setIsLoading(false);

      if (isEditMode) {
        toast.success("Kategori berhasil diupdate");
      } else {
        toast.success("Kategori berhasil ditambahkan");
      }
    }
  }

  async function handleDelete() {
    if (!deleteData) return;

    setIsLoading(true);
    setErrorMessage(null);

    const result = await deleteCategory(deleteData.id);
    if (result.error) {
      setErrorMessage(result.error);
      setIsLoading(false);
    } else {
      onOpenChange(false);
      setIsLoading(false);

      toast.success("Kategori berhasil dihapus");
    }
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <Modal.Backdrop variant="blur">
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>
                {isDeleteMode
                  ? "Delete Category"
                  : isEditMode
                    ? "Edit Category"
                    : "Add Category"}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-2">
              <Surface variant="default">
                {isDeleteMode ? (
                  <div className="space-y-6">
                    <p>
                      Apakah anda yakin ingin menghapus kategori "
                      {deleteData?.name}"?
                    </p>
                    {errorMessage && (
                      <p className="text-red-500 text-sm">{errorMessage}</p>
                    )}
                    <div className="flex flex-row justify-end gap-2">
                      <Button
                        isPending={isLoading}
                        onPress={handleDelete}
                        variant="danger"
                        className="text-white px-4 py-2 rounded-lg"
                      >
                        {({ isPending }) => (
                          <>
                            {isPending ? (
                              <Spinner color="current" size="sm" />
                            ) : (
                              "Delete"
                            )}
                          </>
                        )}
                      </Button>
                      <Button
                        className="px-4 py-2 rounded-lg"
                        onPress={() => onOpenChange(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Form className="space-y-6" action={handleSubmit}>
                    <TextField name="name" value={name} onChange={setName}>
                      <Label>Category Name</Label>
                      <Input placeholder="Masukkan nama kategori" />
                      {errorMessage && <FieldError>{errorMessage}</FieldError>}
                    </TextField>

                    <div className="flex flex-row justify-end gap-2">
                      <Button
                        type="submit"
                        isPending={isLoading}
                        className="text-white px-4 py-2 rounded-lg bg-[#1B4F88]"
                      >
                        {isEditMode ? "Update" : "Submit"}
                      </Button>
                      <Button
                        className="text-white px-4 py-2 rounded-lg"
                        onPress={() => onOpenChange(false)}
                        variant="danger"
                      >
                        Cancel
                      </Button>
                    </div>
                  </Form>
                )}
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
