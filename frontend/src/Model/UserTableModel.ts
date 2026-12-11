import { DetailsInterfaceForSuspend, UserResultDataInterface } from "./ResultModel";

interface UserDataInterface
{
    username:string;
    email:string;
    role:string;
    status:string;
    gender:string;
}

interface FindUserDateInterface extends UserDataInterface
{
    startDate:Date;
    dueDate:Date;
}


interface CreateUserInterface extends UserDataInterface
{
    password:string;
    birthDay:Date;
}

interface UserDataTableInterface
{
    value: number;
    userData: (UserResultDataInterface[] | DetailsInterfaceForSuspend[])[];
    paginationValue: number;
    changeValue?: (type: string, newValue: number) => void;
    setSearchUserData?: (data: { username: string, role: string, status: string, gender: string }) => void;
    searchUserData?: { username: string, role: string, status: string, gender: string };
    searchSuspendUser?: (data: { username: string, role: string, status: string, gender: string }) => Promise<void>;
}

interface ChipBodyInterface
{
    value:number;
    definitionType:string; 
    data:any[]; 
}

export type {UserDataInterface, CreateUserInterface, UserDataTableInterface, ChipBodyInterface}