import React from "react";
import { Dialog } from "primereact/dialog";
import classes from "./ModalComponent.module.css";

const ModalComponent = ({
  isOpen,
  setOpen,
  children,
  onClose,
  header,
  ...props
}) => {
  const handleClose = () => {
    onClose ? onClose() : setOpen(false);
  };

  return (
    <Dialog
      visible={isOpen}
      onHide={handleClose}
      header={header}
      modal
      closable
      dismissableMask
      {...props}
    >
      {children}
    </Dialog>
  );
};

export default ModalComponent;
