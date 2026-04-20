import * as React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { Tabset } from '../Tabset';
import { Colors } from '@monorepo/common/util/Colors';

export default {
  title: 'Components/Base/Tabset',
  component: Tabset,
} as ComponentMeta<typeof Tabset>;

const Template: ComponentStory<typeof Tabset> = (args) => {
    const [tab, setTab] = React.useState(0);
    return <Tabset {...args} active={tab} setActiveTab={setTab}/>
}

export const NavBarStory = Template.bind({});
NavBarStory.args = {
    tabs: [
        {
            name: "Overview",
        },
        {
            name: "Feed",
        },
        {
            name: "Members",
        },
    ],
    color: Colors.Lila500
};
