import { Dialog } from 'primereact/dialog';
import classes from './ConfirmationModal.module.css';
import Button from '../Buttons/Button';

const ConfirmationModal = ({ open, setOpen, confFunc, confFuncPrameter, text = null }) => {
    return (
        <div>
            <Dialog
                visible={open}
                onHide={() => setOpen(false)}
                closable
                header="Please Confirm"
                // style={{ width: '30vw' }}
                footer={
                    <div className="modal-footer btn-container">
                        <div>
                            <Button
                                label={'Cancel'}
                                severity="secondary"
                                onClick={() => setOpen(false)}
                            />
                        </div>
                        <div>
                            <Button
                                label={'Confirm'}
                                onClick={() => {
                                    confFunc(confFuncPrameter);
                                    setOpen(false);
                                }}
                            />
                        </div>
                    </div>
                }
            >
                <div>
                    <div>{text || 'Are you sure you want to proceed with this action?'}</div>
                </div>
            </Dialog>
        </div>
    );
};

export default ConfirmationModal;
