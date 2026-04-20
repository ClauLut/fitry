import * as React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { NavBar } from '@monorepo/common/components/layout/navigation/navBar/NavBar.web';
import { TabScreens } from '@monorepo/common/router/NavigationRouterType';
import { Master } from '@monorepo/common/components/layout/master/Master';

export default {
  title: 'Components/Layout/Master',
  component: Master,
} as ComponentMeta<typeof Master>;

const Template: ComponentStory<typeof Master> = (args) => <Master {...args}/>;

export const MasterStory = Template.bind({});
MasterStory.args = {
};
