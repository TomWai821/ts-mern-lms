import { FC, useState } from "react";
import { Button } from "@mui/material";

import { ModalConfirmButtonInterface } from "../../Model/ModelForModal";
import { DeleteButton } from "../../Data/Style";

const minimumPendingDuration = 3000;

const useButtonPending = (clickEvent:() => void | Promise<void>) =>
{
    const [isPending, setIsPending] = useState<boolean>(false);

    const handleButtonPending = async () =>
    {
        const pendingStartedAt = Date.now();
        setIsPending(true);

        try 
        {
            await clickEvent();
        } 
        finally 
        {
            const remainingPendingTime = minimumPendingDuration - (Date.now() - pendingStartedAt);
            
            if (remainingPendingTime > 0)
            {
                await new Promise<void>((resolve) => setTimeout(resolve, remainingPendingTime));
            }
            setIsPending(false);
        }
    }

    return { isPending, handleButtonPending };
}

const ModalConfirmButton:FC<ModalConfirmButtonInterface> = (modalConfirmButtonData) => 
{
    const { clickEvent, name, buttonType } = modalConfirmButtonData;

    const { isPending, handleButtonPending } = useButtonPending(clickEvent);
    
    const syntaxDetection = (buttonType:string) =>
    {
        switch(buttonType)
        {
            case "Important":
                return {...DeleteButton, marginRight: '10px'};

            default:
                return {marginRight: '10px'};
        }
    }

    return(
        <Button variant='contained' sx={syntaxDetection(buttonType)} onClick={handleButtonPending} disabled={isPending}>
            {name}
        </Button>
    );
}

export default ModalConfirmButton;