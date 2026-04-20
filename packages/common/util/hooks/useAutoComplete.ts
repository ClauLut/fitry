import { OptionType } from "../../components/essentials/select/SelectType";
import * as React from 'react';
import { UserOptionType } from "@monorepo/common/components/base/form/userSearchField/UserSearchField";

export const useAutoComplete = (options: Array<OptionType>, userInput: string, autocomplete: boolean, ) => {
    const [optionList, setOptionList] = React.useState<Array<OptionType>>(options);

    const getFilteredOptions = (userInput: string) => {
        if(autocomplete) {
            return options?.filter(
                option => option.label.toLowerCase().indexOf((userInput).toLowerCase()) > -1
            )
        } else {
            return options;
        }
    }

    React.useEffect(() => {
        const filteredOptions = getFilteredOptions(userInput);
        setOptionList(filteredOptions);
    }, [userInput])

    return optionList;
}

export const useAutoCompleteUser = (userOptions: Array<UserOptionType>, userInput: string, autocomplete: boolean, ) => {
    const [optionList, setOptionList] = React.useState<Array<UserOptionType>>(userOptions);

    const getFilteredOptions = (userInput: string) => {
        if(autocomplete) {
            return userOptions?.filter(
                option => option.label.toLowerCase().indexOf((userInput).toLowerCase()) > -1 || (option.username && option.username.toLowerCase().indexOf((userInput).toLowerCase()) > -1)
            )
        } else {
            return userOptions;
        }
    }

    React.useEffect(() => {
        const filteredOptions = getFilteredOptions(userInput);
        setOptionList(filteredOptions);
    }, [userInput])

    return optionList;
}