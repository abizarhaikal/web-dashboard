import { DashboardWithCount } from "@/types/dashboard.types";
import { Chip, Modal } from "@heroui/react";
import Image from "next/image";

interface PropTypes {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  dashboard: DashboardWithCount | null;
}

export default function ModalDetail({
  isOpen,
  onOpenChange,
  dashboard,
}: PropTypes) {
  if (!dashboard) return null;

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} >
      <Modal.Backdrop variant="blur">
        <Modal.Container placement="auto" scroll="outside">
          <Modal.Dialog className="sm:max-w-2xl">
            <Modal.CloseTrigger />
            {/* Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
              <Image
                src={dashboard.imageUrl}
                alt={dashboard.title}
                fill
                className="object-contain"
              />
            </div>

            <Modal.Header>
              <div className="flex flex-col gap-2 mt-6">
                <div className="flex items-center gap-2">
                  <Chip
                    size="sm"
                    variant="soft"
                    color="accent"
                    className="text-xs font-medium"
                  >
                    {dashboard.category.name}
                  </Chip>
                </div>
                <Modal.Heading className="text-xl font-bold">
                  {dashboard.title}
                </Modal.Heading>
              </div>
            </Modal.Header>

            <Modal.Body className="pb-6 overflow-y-hidden">
              <p className="text-sm text-muted leading-relaxed">
                {dashboard.description}
              </p>
              <p className="text-xs text-muted mt-4">
                Dibuat pada{" "}
                {new Date(dashboard.createdAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
