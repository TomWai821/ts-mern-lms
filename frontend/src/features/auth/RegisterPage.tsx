"use client";
import { FormEvent, ChangeEvent, useState } from 'react';

import { MenuItem, Button, Card, CardContent, Typography, TextField, Box, FormControl } from '@mui/material'

// Another Useful Function
import { DataValidateField } from '../../Controller/ValidateController'
import { GetCurrentDate } from '../../Controller/OtherController';


// Models
import { RegisterModel } from '../../Model/InputFieldModel';

// Data(CSS Syntax and dropdown option)
import { PageItemToCenter, PageTitleSyntax } from '../../Data/Style';
import { RegisterField } from '../../Data/TextFieldsData';
import { useAuthAction } from '../../hooks/actionhook/useAuthAction'
import ModalConfirmButton from '../../component/UIFragment/ModalConfirmButton';

interface ICredentials
{
    email: string;
    username: string;
    password: string;
    birthDay: string;
    gender: string;
}

const useCredentialsHandler = () => 
{
    const [Credentials, setCredentials] = useState({email: "", username: "", password: "", birthDay: GetCurrentDate("String") as string, gender: "Male"});

    const onChange = (event: ChangeEvent<HTMLInputElement>) => 
    {
        const {name, value} = event.target;
        setCredentials({...Credentials, [name]: value});
    }

    return {Credentials, onChange};
}

const useCredentialsValidator = (Credentials: ICredentials) => 
{   
    const { UserRegister } = useAuthAction();

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState({email: "", username: "", password: "", birthDay: ""});
    const [helperTexts, setHelperText] = useState({email: "", username: "", password: "", birthDay: ""});

    const handleDataValidate = async () => 
    {
        let validationPassed = true;
        const newErrors = { ...errors };
        const newHelperTexts = { ...helperTexts };
        setIsSubmitted(true);

        Object.keys(Credentials).forEach((field) => 
        {
            const { helperText, error, success } = DataValidateField(field, Credentials[field as keyof RegisterModel]);
            newHelperTexts[field as keyof typeof newHelperTexts] = helperText;
            newErrors[field as keyof typeof newErrors] = error;

            if(!success) 
            {
                validationPassed = false;
            }
        });

        setHelperText(newHelperTexts);
        setErrors(newErrors);

        if(validationPassed)
        {
            handleRegister();
        } 
    }


    const handleRegister = async () =>
    {
        await UserRegister(Credentials);
        setIsSubmitted(false);
    };

    return {isSubmitted, errors, helperTexts, handleDataValidate};
}

const RegisterPage = () => 
{
    const {Credentials, onChange} = useCredentialsHandler();
    const {isSubmitted, errors, helperTexts, handleDataValidate} = useCredentialsValidator(Credentials);

    return(
        <Box sx={PageItemToCenter}>
            <Card variant='outlined' sx={{ width: 600 }}>
                <CardContent>
                    <Typography sx={PageTitleSyntax}>Register</Typography>
                    {
                        RegisterField.map((field, index) =>
                            (
                                <FormControl key={index} sx={{ marginBottom: 3, width: '100%'}}>
                                    <Typography>{field.label}</Typography>
                                    <TextField 
                                        name={field.name} type={field.type} placeholder={field.name}
                                        value={Credentials[field.name as keyof RegisterModel]}
                                        helperText={isSubmitted && helperTexts[field.name as keyof typeof helperTexts]}
                                        error={isSubmitted && errors[field.name as keyof typeof errors] !== ""} 
                                        onChange={onChange} size="small" required/>
                                </FormControl>
                            )
                        )
                    }       

                    <FormControl sx={{ marginBottom: 5, width: '100%' }}>
                        <Typography>Gender</Typography>
                        <TextField name="gender" value={Credentials.gender} size="small" onChange={onChange} select required>
                            <MenuItem value={"Male"}>Male</MenuItem>
                            <MenuItem value={"Female"}>Female</MenuItem>
                        </TextField>
                    </FormControl>

                    <ModalConfirmButton clickEvent={handleDataValidate} name={"Register"} buttonType={""}/>
                </CardContent>
            </Card>
        </Box>
    )
}

export default RegisterPage
