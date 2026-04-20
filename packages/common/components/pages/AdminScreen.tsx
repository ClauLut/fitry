import React, { FunctionComponent, useEffect, useState } from 'react';
import styled from 'styled-components';
import { GymGroupType } from '../../database/DataTypes';
import { View } from '../essentials/view/View';
import { Button } from '../essentials/button/Button';
import { useClient } from 'react-supabase';
import { Colors } from '../../util/Colors'
import { TextFormat } from '../base/textFormat/TextFormat';
import { BORDER_RADIUS_CONTAINER } from '@monorepo/common/util/Styles'

const StyledDiv = styled(View)`
    height: 500px;
`;

const StyledContainer = styled(View)`
    height: 60px;
    max-width: 800px;
    background-color: ${Colors.Grey100};
    border-radius: ${BORDER_RADIUS_CONTAINER};
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;


export const AdminScreen: FunctionComponent = () => {
    const [gymgroupsRequesting, setGymgroupsRequesting] = useState<Array<GymGroupType>>();
    const client = useClient();

   function saveGymGroups() {
        getGymGroups().then((data: GymGroupsResponse) => {
            let gymgroups: Array<GymGroupType>;
            if(data.data) {
                gymgroups = data.data;
                setGymgroupsRequesting(data.data)
            }
        });
    }

    function setAcceptedAndReload(group_id: number) {
        setAcceptedGymGroup(group_id).then((res) => {
            saveGymGroups();
        })
    }

    async function setAcceptedGymGroup(group_id: number) {
        return await client.from('gymgroup').update({'accepted': true}).eq('id', group_id);
    }

    async function getGymGroups() {
        //TODO: send email with confirmation
        return await client.from('gymgroup').select('*').eq('accepted', false);
    }

    type GymGroupsResponse = Awaited<ReturnType<typeof getGymGroups>>;
    

    useEffect(() => {
        saveGymGroups();
    }, [])


    return (
        <StyledDiv>
            {gymgroupsRequesting && gymgroupsRequesting.map((gymgroupData: GymGroupType) => {
                return (
                    <StyledContainer>
                        <TextFormat type={"body1Regular"}>{gymgroupData.gym_company_name}, {gymgroupData.street} {gymgroupData.postcode} {gymgroupData.city} {gymgroupData.country}</TextFormat>
                        <Button text={"accept"} onClick={() => setAcceptedAndReload(gymgroupData.id)}/>
                    </StyledContainer>)
            })}
        </StyledDiv>
    )
}
