import { FC, Fragment, lazy, Suspense } from "react"

// Tabs
import CustomTabPanel from "../../../component/UIFragment/CustomTabPanel"

// Model
import { UserDataTableInterface } from "../../../Model/UserTableModel"

const AllUserTable = lazy(() => import("./AllUserTable"));
const SuspendedUserTable = lazy(() => import("./SuspendUserTable"));

const UserTabPanel:FC<UserDataTableInterface> = (userTableData) =>
{
    const {value, userData, paginationValue, changeValue, setSearchUserData, searchUserData, searchSuspendUser} = userTableData

    const UserRecordTables = 
    [
        <AllUserTable key="all-users" userData={userData} value={value} paginationValue={paginationValue} changeValue={changeValue} setSearchUserData={setSearchUserData} searchUserData={searchUserData} searchSuspendUser={searchSuspendUser}/>,
        <SuspendedUserTable key="suspended-users" userData={userData} value={value} paginationValue={paginationValue}/>
    ];

    return(
        <Fragment>
            <Suspense fallback={<div>Loading...</div>}>
            {
                UserRecordTables.map((table, index) => 
                (
                    <CustomTabPanel key={index} index={index} value={value}>
                        {table}
                    </CustomTabPanel>
                ))
            }
            </Suspense>
        </Fragment>
    )
}

export default UserTabPanel