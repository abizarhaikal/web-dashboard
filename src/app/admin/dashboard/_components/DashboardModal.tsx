"use client";

import {
  createDashboard,
  deleteDashboard,
  updateDashboard,
} from "@/actions/dashboard";
import { uploadImage } from "@/actions/upload";
import {
  Button,
  Form,
  Input,
  Key,
  Label,
  ListBox,
  Modal,
  Select,
  Spinner,
  Surface,
  TextField,
  toast,
} from "@heroui/react";
import { useEffect, useRef, useState } from "react";

interface CategoryOption {
  id: string;
  name: string;
}

interface DashboardData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  categoryId: string;
  imagePublicId?: string;
}

interface PropTypes {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  editData?: DashboardData | null;
  deleteData?: DashboardData | null;
  categories: CategoryOption[];
}

export default function DashboardModal({
  isOpen,
  onOpenChange,
  editData,
  deleteData,
  categories,
}: PropTypes) {
  const isEditMode = !!editData;
  const isDeleteMode = !!deleteData;

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Key | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync input values when modal opens
  useEffect(() => {
    if (isOpen) {
      setTitle(editData?.title ?? "");
      setDescription(editData?.description ?? "");
      setSelectedCategory(editData?.categoryId ?? null);
      setErrorMessage(null);
      setIsLoading(false);

      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [isOpen, editData, deleteData]);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setErrorMessage(null);

    // Handle file upload
    const imageFile = fileInputRef.current?.files?.[0];

    if (imageFile && imageFile.size > 0) {
      const uploadForm = new FormData();
      uploadForm.append("file", imageFile);

      const uploadResult = await uploadImage(uploadForm);

      if (!uploadResult.success) {
        setErrorMessage(uploadResult.error || "Gagal upload gambar");
        setIsLoading(false);
        return;
      }

      formData.set("imageUrl", uploadResult.data?.url ?? "");
      formData.set("imagePublicId", uploadResult.data?.publicId ?? "");
    } else if (isEditMode && editData?.imageUrl) {
      // Keep existing image when editing without uploading new one
      formData.set("imageUrl", editData.imageUrl);
      formData.set("imagePublicId", editData.imagePublicId ?? "");
    }

    // Set categoryId from Select
    if (selectedCategory) {
      formData.set("categoryId", String(selectedCategory));
    }

    const result = editData
      ? await updateDashboard(formData, editData.id)
      : await createDashboard(formData);

    if (result.error) {
      setErrorMessage(result.error);
      setIsLoading(false);
    } else {
      onOpenChange(false);
      setIsLoading(false);

      if (isEditMode) {
        toast.success("Dashboard berhasil diupdate");
      } else {
        toast.success("Dashboard berhasil ditambahkan");
      }
    }
  }

  async function handleDelete() {
    if (!deleteData) return;

    setIsLoading(true);
    setErrorMessage(null);

    const result = await deleteDashboard(deleteData.id);

    if (result.error) {
      setErrorMessage(result.error);
      setIsLoading(false);
    } else {
      onOpenChange(false);
      setIsLoading(false);

      toast.success("Dashboard berhasil dihapus");
    }
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <Modal.Backdrop variant="blur">
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-lg">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>
                {isDeleteMode
                  ? "Delete Dashboard"
                  : isEditMode
                    ? "Edit Dashboard"
                    : "Add Dashboard"}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-2">
              <Surface variant="default">
                {isDeleteMode ? (
                  <div className="space-y-6">
                    <p>
                      Apakah anda yakin ingin menghapus dashboard &quot;
                      {deleteData?.title}&quot;?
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
                        Delete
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
                    {/* Error message */}
                    {errorMessage && (
                      <p className="text-red-500 text-sm">{errorMessage}</p>
                    )}

                    {/* Title */}
                    <TextField name="title" value={title} onChange={setTitle}>
                      <Label>Dashboard Title</Label>
                      <Input placeholder="Masukkan judul dashboard" />
                    </TextField>

                    {/* Description */}
                    <TextField
                      name="description"
                      value={description}
                      onChange={setDescription}
                    >
                      <Label>Dashboard Description</Label>
                      <Input placeholder="Masukkan deskripsi dashboard" />
                    </TextField>

                    {/* Image Upload — native input, bukan TextField */}
                    <div className="flex flex-col gap-1.5">
                      <Label>Dashboard Image</Label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-[#1B4F88] file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-[#163f6e] file:cursor-pointer"
                      />
                      {isEditMode && editData?.imageUrl && (
                        <p className="text-xs text-muted">
                          Kosongkan jika tidak ingin mengubah gambar
                        </p>
                      )}
                    </div>

                    {/* Category Select */}
                    <Select
                      value={selectedCategory}
                      selectionMode="single"
                      onChange={setSelectedCategory}
                    >
                      <Label>Category</Label>
                      <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>
                      <Select.Popover>
                        <ListBox>
                          {categories.map((cat) => (
                            <ListBox.Item
                              key={cat.id}
                              id={cat.id}
                              textValue={cat.name}
                            >
                              {cat.name}
                              <ListBox.ItemIndicator />
                            </ListBox.Item>
                          ))}
                        </ListBox>
                      </Select.Popover>
                    </Select>

                    <div className="flex flex-row justify-end gap-2">
                      <Button
                        type="submit"
                        isPending={isLoading}
                        className="text-white px-4 py-2 rounded-lg bg-[#1B4F88]"
                      >
                        {({ isPending }) => (
                          <>
                            {isPending ? (
                              <Spinner color="current" size="sm" />
                            ) : isEditMode ? (
                              "Update"
                            ) : (
                              "Submit"
                            )}
                          </>
                        )}
                      </Button>
                      <Button
                        className="text-white px-4 py-2 rounded-lg"
                        onPress={() => onOpenChange(false)}
                        variant="danger"
                        isDisabled={isLoading}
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
