import * as React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { NavBar } from '@monorepo/common/components/layout/navigation/navBar/NavBar.web';
import { TabScreens } from '@monorepo/common/router/NavigationRouterType';

export default {
  title: 'Components/Layout/NavBar',
  component: NavBar,
} as ComponentMeta<typeof NavBar>;

const Template: ComponentStory<typeof NavBar> = (args) => <NavBar {...args}/>;

export const NavBarStory = Template.bind({});
NavBarStory.args = {
  screens: TabScreens,
};
