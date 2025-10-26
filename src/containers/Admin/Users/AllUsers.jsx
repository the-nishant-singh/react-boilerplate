import React, { useEffect, useState } from 'react';
import Typography from '../../../components/Typography/Typography';
import Tag from '../../../components/Tag/Tag';
import Button from '../../../components/Buttons/Button';
import Table from '../../../components/Table/Table';
import CreateUserModal from './ModalComponent/CreateUser';
import { AdminUserService } from '../../../services/UserService';
import { useLoader } from '../../../hooks';
import { capitalize } from 'lodash';
import { ToggleButton } from '../../../components/ToggleButton/ToggleButton';
import IconComponent from '../../../components/Icon/Icon';
import { UilPen, UilTrash } from '@iconscout/react-unicons';
import ConfirmationModal from '../../../components/ConfirmationModal/ConfirmationModal';
import { useToast } from '../../../context/ToastContext';

const LIMIT = 10;

export const AllUsers = () => {
    const [startLoader, stopLoader] = useLoader();
    const { showSuccess, showError } = useToast();
    const [tableData, setTableData] = useState([]);
    const [skip, setSkip] = useState(0);
    const [page, setPage] = useState(0);
    const [totalCount, setTotalCount] = useState(0);
    const [createEditModal, setCreateEditModal] = useState({ status: false, data: null });
    const [confirmationModal, setConfirmationModal] = useState({
        status: false,
        id: '',
    });
    const [refresh, setRefresh] = useState(null);

    const handlePageChange = (pageno) => {
        setSkip(LIMIT * pageno);
        setPage(pageno);
    };

    useEffect(() => {
        getData();
    }, [refresh, page]);

    const getData = () => {
        AdminUserService.GetAll(
            {
                limit: LIMIT,
                skip,
            },
            () => startLoader('getAll'),
            handleSuccess,
            handleError,
            () => stopLoader('getAll')
        );
    };

    const handleSuccess = ({ data }) => {
        if (Array.isArray(data.data.users)) {
            const processed = data.data.users.map((item, index) => ({
                ...item,
                sno: index + 1,

                sUserRole: (
                    <Tag
                        label={capitalize(item.userRole)}
                        severity={item.userRole === 'admin' ? 'info' : 'success'}
                    />
                ),
                access: (
                    <div className="action-container">
                        <div>
                            <ToggleButton
                                value={Boolean(item.hasAccess)}
                                onChange={(e) => handleChangeAccess(item.id, e.target.value)}
                            />
                        </div>
                    </div>
                ),
                action: (
                    <div className="action-container">
                        <div onClick={() => setCreateEditModal({ status: true, data: item })}>
                            <IconComponent icon={UilPen} tooltip={'Edit'} />
                        </div>
                        <div onClick={() => setConfirmationModal({ status: true, id: item.id })}>
                            <IconComponent icon={UilTrash} tooltip={'Edit'} />
                        </div>
                    </div>
                ),
            }));
            setTableData(processed);
        }

        if (data.data.total >= 0) setTotalCount(data.data.total);
    };

    const handleChangeAccess = (id, value) => {
        if (id) {
            AdminUserService.UpdateAccess(
                id,
                { access: value },
                () => startLoader('access'),
                handleAccessSuccess,
                handleError,
                () => stopLoader('access')
            );
        }
    };

    const handleAccessSuccess = () => {
        setRefresh(Date.now());
        showSuccess('Access updated!');
    };

    const handleDelete = (id) => {
        if (id) {
            AdminUserService.Delete(
                id,
                () => startLoader('delete'),
                handleDeleteSuccess,
                handleError,
                () => stopLoader('delete')
            );
        }
    };

    const handleDeleteSuccess = () => {
        setRefresh(Date.now());
        showSuccess('Deleted successfully!');
    };

    const handleError = (err) => {
        if (err && err.response) showError(err.response.data.message);
    };

    return (
        <>
        <div  className='filter-row'>

        </div>
        <div className='panel-container'>
            <div>
                <div className="page-header">
                    <div className="page-header-left">
                        <Typography content={`All Users`} />
                        <Tag label={`Total Count : ${totalCount}`} />
                    </div>
                    <div className="page-header-right">
                        <Button
                            label="Add User"
                            onClick={() => {
                                setCreateEditModal({ status: true, data: null });
                            }}
                        />
                    </div>
                </div>
                <Table
                    head={[
                        { header: 'ID', field: 'id' },
                        { header: 'NAME', field: 'name' },
                        { header: 'EMAIL', field: 'email' },
                        { header: 'CONTACT', field: 'phone' },
                        { header: 'ROLE', field: 'sUserRole' },
                        { header: 'ACCESS', field: 'access' },
                        { header: 'ACTION', field: 'action' },
                    ]}
                    data={tableData}
                    page={page}
                    Pagination={true}
                    limit={LIMIT}
                    handlePageChange={handlePageChange}
                    totalCount={totalCount}
                />
            </div>
            <CreateUserModal
                isOpen={createEditModal.status}
                setOpen={() => setCreateEditModal({ status: false, data: null })}
                editData={createEditModal.data}
                setRefresh={setRefresh}
            />
            <ConfirmationModal
                confFunc={handleDelete}
                open={confirmationModal.status}
                setOpen={(status) => {
                    setConfirmationModal({ status, id: '' });
                }}
                confFuncPrameter={confirmationModal.id}
            />
        </div>
        </>
    );
};
