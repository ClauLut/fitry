import * as React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { Switch } from '../Switch';

export default {
  title: 'Components/Base/Switch',
  component: Switch,
} as ComponentMeta<typeof Switch>;

const Template: ComponentStory<typeof Switch> = (args) => {
  const [value, setValue] = React.useState<boolean>(true);

  return( 
    <Switch {...args} value={value} onValueChange={()=>setValue(!value)} />
  );
}

export const SwitchStory = Template.bind({});
SwitchStory.args = {
};
