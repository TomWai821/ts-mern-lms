import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { useContactContext } from "../../Context/Book/ContactContext";
import { useDefinitionContext } from "../../Context/Book/DefinitionContext";
import { fetchFavouriteBookWithFilter, fetchSelfLoanBookWithFilter } from "../contents/selfRecordService";
import { useSelfBookRecordContext } from "../../Context/Book/SelfBookRecordContext";
import { useAuthContext } from "../../Context/User/AuthContext";
import { BookDataInterface, LoanBookInterface } from "../../Model/ResultModel";


const defaultLoanSearchData = {bookname: "", status: "All"};
const defaultFavouriteSearchData = {bookname: "", status: "All", author: "All", publisher: "All", genre: "All", language: "All"};

export const useSelfRecordFilter = (tabValue:number) =>
{
    const { contact } = useContactContext();
    const { definition } = useDefinitionContext();
    const { initSelfRecords, refreshSelfRecords, modifySelfRecords } = useSelfBookRecordContext();
    const { isLoggedIn, isAuthLoading } = useAuthContext();

    const [loanSearchData, setLoanSearchData] = useState(defaultLoanSearchData);
    const [favouriteSearchData, setFavouriteSearchData] = useState(defaultFavouriteSearchData);
    const searchData = tabValue === 0 ? loanSearchData : favouriteSearchData;

    const searchSelfRecord = async () => 
    {
        switch(tabValue)
        {
            case 0:
                const selfLoanBook = await fetchSelfLoanBookWithFilter("Self", loanSearchData.bookname, loanSearchData.status);
                modifySelfRecords({type: "SET_SELF_LOAN_BOOK", payload: selfLoanBook as LoanBookInterface[]});
                break;

            case 1:
                const genreID = definition[0].find((genre) => genre.genre === favouriteSearchData.genre)?._id as string;
                const languageID = definition[1].find((language) => language.language === favouriteSearchData.language)?._id as string;
                
                const authorID = contact[0].find((author) => author.author === favouriteSearchData.author)?._id as string;
                const publisherID = contact[1].find((publisher) => publisher.publisher === favouriteSearchData.publisher)?._id as string;
                const favouriteBook = await fetchFavouriteBookWithFilter(favouriteSearchData.bookname, favouriteSearchData.status, genreID, languageID, authorID, publisherID);
                modifySelfRecords({type: "SET_FAVOURITE_BOOK", payload: favouriteBook as BookDataInterface[]});
                break;
        }
    }

    const onChange = (event:ChangeEvent<HTMLInputElement>) => 
    {
        const {name, value} = event.target;

        if (tabValue === 0)
        {
            setLoanSearchData({...loanSearchData, [name]: value});
        }
        else
        {
            setFavouriteSearchData({...favouriteSearchData, [name]: value});
        }
    }

    const resetFilter = useCallback(() => 
    {
        switch(tabValue)
        {
            case 0:
                setLoanSearchData(defaultLoanSearchData);
                refreshSelfRecords("LoanBook");
                break;

            case 1:
                setFavouriteSearchData(defaultFavouriteSearchData);
                refreshSelfRecords("FavouriteBook");
                break;
        }
    }, [tabValue, refreshSelfRecords])

    useEffect(() =>
    {
        if(isAuthLoading) return;

        if(isLoggedIn)
        {
            initSelfRecords();
        }
    },[isAuthLoading, isLoggedIn, initSelfRecords])

    return { searchData, onChange, searchSelfRecord, resetFilter };
}